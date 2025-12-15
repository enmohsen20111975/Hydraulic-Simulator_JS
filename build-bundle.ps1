# Build script to bundle all modules into a single file for WordPress
$outputFile = "electrical-simulator-bundle.js"
$files = @(
    "modules\core\Utils.js",
    "modules\core\State.js",
    "modules\core\Canvas.js",
    "modules\core\ComponentDefinitions.js",
    "modules\core\ComponentRenderer.js",
    "modules\core\WireRouter.js",
    "modules\core\WireEditor.js",
    "modules\features\CircuitAnalyzer.js",
    "modules\tools\SelectionTool.js",
    "modules\tools\WireTool.js",
    "modules\tools\PanTool.js",
    "modules\ui\UIModule.js",
    "app.js"
)

# Remove export/import statements and combine
$content = "(function() {`n'use strict';`n`n"

foreach ($file in $files) {
    if (Test-Path $file) {
        $fileContent = Get-Content $file -Raw
        # Remove import statements
        $fileContent = $fileContent -replace "import\s+{[^}]*}\s+from\s+[^;]+;", ""
        $fileContent = $fileContent -replace "import\s+[^;]+;", ""
        # Remove export keywords
        $fileContent = $fileContent -replace "export\s+class", "class"
        $fileContent = $fileContent -replace "export\s+function", "function"
        $fileContent = $fileContent -replace "export\s+const", "const"
        $fileContent = $fileContent -replace "export\s+{[^}]*}", ""
        
        $content += "`n// ===== $file =====`n"
        $content += $fileContent
    }
}

$content += "`n})();`n"

Set-Content -Path $outputFile -Value $content
Write-Host "Bundle created: $outputFile"
