from PIL import Image,ImageChops
D='/home/claude/meridian-chrono-staging/photos/builder/'
def fade(im,a=.16,b=.16):
    w,h=im.size; m=Image.new('L',(1,h)); 
    for y in range(h):
        t=min(1,y/(h*a),(h-1-y)/(h*b)); m.putpixel((0,y),int(255*(t*t*(3-2*t))))
    im.putalpha(ImageChops.multiply(im.getchannel('A'),m.resize((w,h)))); return im
C=Image.new('RGBA',(1800,1125),(0,0,0,0))
for n,x,y,k in [('spectrum',30,150,.78),('abyss',1146,150,.78),('meridian',480,38,1.05)]:
    im=Image.open(D+f'p-{n}.webp').convert('RGBA'); w,h=int(800*k),int(1000*k); C.alpha_composite(fade(im.resize((w,h),Image.LANCZOS)),(x,y))
C.save(D+'trio.webp',quality=86,method=6); C.resize((900,562),Image.LANCZOS).save(D+'trio-m.webp',quality=84,method=6)
Image.open(D+'stage.webp').resize((300,300),Image.LANCZOS).save(D+'stage-s.webp',quality=84)
