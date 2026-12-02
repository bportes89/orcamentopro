import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";

import { resolveErrorMessage } from "@/lib/resolve-error-message";

function normalizarUri(caminho: string): string {
  if (/^(file:|content:|data:)/i.test(caminho)) {
    return caminho;
  }

  if (caminho.startsWith("/")) {
    return `file://${caminho}`;
  }

  return caminho;
}

export async function compartilharPdf(
  caminho: string,
  _mensagem: string,
): Promise<void> {
  const disponivel = await Sharing.isAvailableAsync();

  if (!disponivel) {
    throw new Error(
      "Compartilhamento de PDF não está disponível neste dispositivo.",
    );
  }

  const uri = normalizarUri(caminho);
  const info = await FileSystem.getInfoAsync(uri);

  if (!info.exists) {
    throw new Error(
      "O PDF não foi encontrado no aparelho. Gere o arquivo novamente.",
    );
  }

  await Sharing.shareAsync(uri, {
    mimeType: "application/pdf",
    UTI: "com.adobe.pdf",
    dialogTitle: "Compartilhar orçamento",
  });
}

export function mensagemErroCompartilhamento(error: unknown): string {
  return resolveErrorMessage(error);
}
