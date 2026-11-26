UPDATE "Subscription" AS s
SET "currentPeriodEnd" = t."createdAt" + INTERVAL '7 days'
FROM "Tenant" AS t
WHERE s."tenantId" = t."id"
  AND s."status" = 'TRIAL'
  AND s."currentPeriodEnd" IS NULL;
