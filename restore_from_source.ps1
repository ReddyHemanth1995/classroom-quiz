
$sourceFile = "source_material.txt"
$content = Get-Content -Path $sourceFile -Raw
$sections = $content -split "----------------------------------------`r`nFILE: "

# Skip the first empty section if any
foreach ($section in $sections) {
    if ($section.Trim() -eq "") { continue }
    
    # Extract filename (first line)
    $lines = $section -split "`r`n"
    if ($lines.Count -lt 3) { continue }
    
    $filePath = $lines[0].Trim()
    $fileParent = $filePath | Split-Path -Parent
    $fileName = $filePath | Split-Path -Leaf
    
    # Extract content (skip 2 lines: the file path line and the separator line)
    # The source_material format seems to be:
    # FILE: path/to/file
    # ----------------------------------------
    # content
    
    # Wait, the split removed "FILE: " prefix?
    # No, the split pattern was "FILE: ".
    
    # Let's adjust parsing.
    # The previous output showed:
    # ----------------------------------------
    # FILE: frontend/src/pages/CreateSession.jsx
    # ----------------------------------------
    # content...
    
    # So if we split by "----------------------------------------", we get blocks.
}

$raw = Get-Content -Path $sourceFile -Raw
$parts = $raw -split "-{40}"

for ($i = 0; $i -lt $parts.count; $i++) {
   $p = $parts[$i].Trim()
   if ($p.StartsWith("FILE: ")) {
      $pathLine = $p -replace "FILE: ", ""
      $pathLine = $pathLine.Trim()
      
      # The next part is the content (after the next separator)
      if ($i + 1 -lt $parts.count) {
          $fileContent = $parts[$i+1]
          # Trim leading newline if present
          if ($fileContent.StartsWith("`r`n")) { $fileContent = $fileContent.Substring(2) }
             
          # Validate path
          if ($pathLine -ne "") {
             # Construct full path. The script assumes "classroom-quiz" folder structure 
             # but source says "frontend/src/...".
             # We want to write to "classroom-quiz/frontend/src/..."
             
             $targetPath = Join-Path "classroom-quiz" $pathLine
             $dir = Split-Path $targetPath -Parent
             if (!(Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
             
             $fileContent | Out-File -FilePath $targetPath -Encoding utf8 -Force
             Write-Host "Restored $targetPath"
          }
      }
   }
}
