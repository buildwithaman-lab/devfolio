$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function Get-AverageColor {
  param(
    [System.Drawing.Bitmap]$Bitmap
  )

  $samples = @(
    @{ X = 8; Y = 8 },
    @{ X = $Bitmap.Width - 9; Y = 8 },
    @{ X = 8; Y = $Bitmap.Height - 9 },
    @{ X = $Bitmap.Width - 9; Y = $Bitmap.Height - 9 },
    @{ X = [int]($Bitmap.Width * 0.5); Y = 10 },
    @{ X = [int]($Bitmap.Width * 0.5); Y = $Bitmap.Height - 10 },
    @{ X = 10; Y = [int]($Bitmap.Height * 0.5) },
    @{ X = $Bitmap.Width - 10; Y = [int]($Bitmap.Height * 0.5) }
  )

  $r = 0.0
  $g = 0.0
  $b = 0.0

  foreach ($sample in $samples) {
    $color = $Bitmap.GetPixel($sample.X, $sample.Y)
    $r += $color.R
    $g += $color.G
    $b += $color.B
  }

  $count = [double]$samples.Count
  return [PSCustomObject]@{
    R = $r / $count
    G = $g / $count
    B = $b / $count
  }
}

function Remove-Background {
  param(
    [string]$InputPath,
    [string]$OutputPath
  )

  $bitmap = [System.Drawing.Bitmap]::new($InputPath)
  $background = Get-AverageColor -Bitmap $bitmap
  $threshold = 26.0
  $softness = 92.0

  for ($y = 0; $y -lt $bitmap.Height; $y++) {
    for ($x = 0; $x -lt $bitmap.Width; $x++) {
      $pixel = $bitmap.GetPixel($x, $y)

      $dr = [double]$pixel.R - $background.R
      $dg = [double]$pixel.G - $background.G
      $db = [double]$pixel.B - $background.B
      $distance = [Math]::Sqrt(($dr * $dr) + ($dg * $dg) + ($db * $db))

      $alpha = 0.0

      if ($distance -gt $threshold) {
        $alpha = [Math]::Min(255.0, (($distance - $threshold) / $softness) * 255.0)
      }

      if ($alpha -lt 1) {
        $bitmap.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, $pixel.R, $pixel.G, $pixel.B))
      }
      else {
        $bitmap.SetPixel($x, $y, [System.Drawing.Color]::FromArgb([int]$alpha, $pixel.R, $pixel.G, $pixel.B))
      }
    }
  }

  $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

$root = 'C:\devfolio-aman\public\assets\story'

Remove-Background -InputPath (Join-Path $root 'macbook-closed-raw.png') -OutputPath (Join-Path $root 'macbook-closed-cutout.png')
Remove-Background -InputPath (Join-Path $root 'macbook-open-angled-raw.png') -OutputPath (Join-Path $root 'macbook-open-angled-cutout.png')
Remove-Background -InputPath (Join-Path $root 'macbook-open-front-raw.png') -OutputPath (Join-Path $root 'macbook-open-front-cutout.png')
