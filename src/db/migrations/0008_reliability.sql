UPDATE `orcamento_itens`
SET `updated_at` = `created_at`
WHERE `updated_at` IS NULL OR `updated_at` = '';
