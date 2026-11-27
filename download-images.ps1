$base = 'https://chic-lightning.netlify.app'
$dest = Join-Path $PSScriptRoot 'img'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$files = @(
  'WhatsApp_Image_2024-11-21_at_09.52.28_3c033cf8-removebg-preview.png',
  'ceiling lights.jpeg',
  'wall lights.avif',
  'lamps.avif',
  'chander.jpg',
  'outdoor.avif',
  'flem image1.jpg',
  'flex image2.jpg',
  'flex image3.jpg',
  'flex image4.jpg',
  'flex image5.jpg',
  'flex image6.jpg',
  'wall flex1.jpg',
  'wall flex2.jpg',
  'wall flex3.jpg',
  'wall flex4.jpg',
  'wall flex5.jpg',
  'wall flex6.jpg',
  'flex lamp1.jpg',
  'flex lamp2.jpg',
  'flex lamp3.jpg',
  'flex lamp4.jpg',
  'flex lamp5.jpg',
  'flex lamp6.jpg',
  'flex outdoor1.jpg',
  'flex outdoor2.jpg',
  'flex outdoor3.jpg',
  'flex outdoor4.jpg',
  'flex outdoor5.jpg',
  'flex outdoor6.jpg',
  'fan1.jpg',
  'fan2.jpg',
  'fan3.jpg',
  'fan4.jpg',
  'fan5.jpg',
  'fan6.jpg',
  'flex home1.jpg',
  'flex home2.jpg',
  'flex home3.jpg',
  'flex home4.jpg',
  'flex home5.jpg',
  'flex home6.jpg',
  'gallery1.jpg',
  'gallery2.jpg',
  'gallery3.jpg',
  'gallery4.jpg',
  'smart light1.jpg',
  'smart light2.jpg',
  'outdoorlight.jpg',
  'offer1.jpg',
  'offer2.jpg',
  'offer3.jpg'
)

foreach ($file in $files) {
  $url = $base + '/img/' + $file.Replace(' ', '%20')
  $out = Join-Path $dest $file
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -ErrorAction Stop
    Write-Output "OK  $file"
  } catch {
    Write-Output "ERR $file : $($_.Exception.Message)"
  }
}
