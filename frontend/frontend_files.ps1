# ==============================================================================
# CodeSense AI — Add Missing Frontend Files
# This script only creates files that don't already exist
# Run from: codesense-ai/frontend directory
# ==============================================================================

$base = "."

$dirs = @(
    # App Router directories
    "$base\app\(auth)\sign-in",
    "$base\app\(auth)\sign-up",
    "$base\app\(dashboard)\dashboard",
    "$base\app\(dashboard)\review\[id]",
    "$base\app\(dashboard)\history",
    "$base\app\(dashboard)\settings",
    "$base\app\api\webhooks\clerk",

    # Components
    "$base\components\editor",
    "$base\components\review",
    "$base\components\dashboard",
    "$base\components\layout",
    "$base\components\landing",
    "$base\components\shared",

    # Core directories
    "$base\hooks",
    "$base\store",
    "$base\types",
    "$base\config"
)

$files = @(
    # ── app/(auth)/
    "$base\app\(auth)\sign-in\page.tsx",
    "$base\app\(auth)\sign-up\page.tsx",
    "$base\app\(auth)\layout.tsx",

    # ── app/(dashboard)/
    "$base\app\(dashboard)\layout.tsx",
    "$base\app\(dashboard)\dashboard\page.tsx",
    "$base\app\(dashboard)\dashboard\loading.tsx",
    "$base\app\(dashboard)\review\page.tsx",
    "$base\app\(dashboard)\review\loading.tsx",
    "$base\app\(dashboard)\review\[id]\page.tsx",
    "$base\app\(dashboard)\history\page.tsx",
    "$base\app\(dashboard)\history\loading.tsx",
    "$base\app\(dashboard)\settings\page.tsx",

    # ── app/api/
    "$base\app\api\webhooks\clerk\route.ts",

    # ── components/ui/ (shadcn extras)
    "$base\components\ui\dialog.tsx",
    "$base\components\ui\badge.tsx",
    "$base\components\ui\progress.tsx",
    "$base\components\ui\tabs.tsx",
    "$base\components\ui\tooltip.tsx",
    "$base\components\ui\separator.tsx",
    "$base\components\ui\scroll-area.tsx",
    "$base\components\ui\dropdown-menu.tsx",
    "$base\components\ui\avatar.tsx",
    "$base\components\ui\skeleton.tsx",
    "$base\components\ui\sheet.tsx",
    "$base\components\ui\select.tsx",
    "$base\components\ui\input.tsx",
    "$base\components\ui\label.tsx",
    "$base\components\ui\card.tsx",

    # ── components/editor/
    "$base\components\editor\CodeEditor.tsx",
    "$base\components\editor\EditorToolbar.tsx",
    "$base\components\editor\LanguageBadge.tsx",
    "$base\components\editor\EditorSettings.tsx",

    # ── components/review/
    "$base\components\review\ReviewCard.tsx",
    "$base\components\review\CitationPanel.tsx",
    "$base\components\review\DiffViewer.tsx",
    "$base\components\review\QualityScore.tsx",
    "$base\components\review\StreamingReview.tsx",
    "$base\components\review\SecurityTab.tsx",
    "$base\components\review\PerformanceTab.tsx",
    "$base\components\review\StyleTab.tsx",
    "$base\components\review\BugsTab.tsx",
    "$base\components\review\BestPracticesTab.tsx",
    "$base\components\review\ExportButton.tsx",
    "$base\components\review\ReviewSkeleton.tsx",

    # ── components/dashboard/
    "$base\components\dashboard\StatsCard.tsx",
    "$base\components\dashboard\RecentReviews.tsx",
    "$base\components\dashboard\UsageChart.tsx",
    "$base\components\dashboard\WelcomeBanner.tsx",

    # ── components/layout/
    "$base\components\layout\Navbar.tsx",
    "$base\components\layout\Sidebar.tsx",
    "$base\components\layout\Footer.tsx",
    "$base\components\layout\CommandMenu.tsx",
    "$base\components\layout\MobileSidebar.tsx",

    # ── components/landing/
    "$base\components\landing\Hero.tsx",
    "$base\components\landing\Features.tsx",
    "$base\components\landing\HowItWorks.tsx",
    "$base\components\landing\Pricing.tsx",
    "$base\components\landing\Testimonials.tsx",
    "$base\components\landing\Navbar.tsx",
    "$base\components\landing\Footer.tsx",

    # ── components/shared/
    "$base\components\shared\ThemeToggle.tsx",
    "$base\components\shared\LoadingSpinner.tsx",
    "$base\components\shared\ErrorBoundary.tsx",
    "$base\components\shared\PageTransition.tsx",
    "$base\components\shared\SmoothScroll.tsx",

    # ── hooks/
    "$base\hooks\useReview.ts",
    "$base\hooks\useReviewHistory.ts",
    "$base\hooks\useCodeEditor.ts",
    "$base\hooks\useCommandMenu.ts",
    "$base\hooks\useTheme.ts",
    "$base\hooks\useDebounce.ts",
    "$base\hooks\useLocalStorage.ts",

    # ── store/ (Zustand)
    "$base\store\reviewStore.ts",
    "$base\store\editorStore.ts",
    "$base\store\uiStore.ts",

    # ── types/
    "$base\types\review.ts",
    "$base\types\api.ts",
    "$base\types\user.ts",
    "$base\types\index.ts",

    # ── config/
    "$base\config\site.ts",
    "$base\config\nav.ts"
)

# Create all directories
foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

# Create only files that DON'T already exist
$created = 0
$skipped = 0

foreach ($file in $files) {
    if (-Not (Test-Path $file)) {
        New-Item -ItemType File -Force -Path $file | Out-Null
        $created++
    } else {
        $skipped++
    }
}

Write-Host ""
Write-Host "✅ Done!" -ForegroundColor Green
Write-Host "📄 Created : $created new files" -ForegroundColor Cyan
Write-Host "⏭️  Skipped : $skipped existing files (not overwritten)" -ForegroundColor Yellow
