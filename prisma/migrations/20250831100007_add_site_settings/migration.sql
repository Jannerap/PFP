-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'site',
    "siteName" TEXT NOT NULL DEFAULT 'PFP',
    "primaryColor" TEXT NOT NULL DEFAULT '#00e5ff',
    "secondaryColor" TEXT NOT NULL DEFAULT '#7c4dff',
    "accentColor" TEXT NOT NULL DEFAULT '#00ff9d',
    "updatedAt" DATETIME NOT NULL
);
