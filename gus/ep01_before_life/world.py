# patches the base 3D world: ground, plants, rocks, mountains, clouds
head=r(head,"const hh=(x,z)=>{","const hh=(x,z)=>{if(z<-5)return Math.max(-4,(z+5)*.45)+.1*Math.sin(x*.8);return .1*Math.sin(x*.9+z*.7)*(Math.abs(z)>2.5?1:.15);")
for x,y in(("'#8fb552'","'#5a4744'"),("'#6f9a42'","'#43353a'"),("'#cdb476'","'#775a4c'")):head=r(head,x,y)
for n in("i<150;i++","i<420;i++","i<120;i++"):head=r(head,n,"i<0;i++")
head=r(head,"i<130;i++){const x=rr(-90,97),z=R()<.7?rr(-22,-3.6):rr(3.4,8)","i<230;i++){const x=rr(-90,97),z=R()<.6?rr(-6.5,-2.6):rr(3.2,8)")
head=r(head,"['#a59a8c','#8f8a84','#b8a88c'][i%3]","['#6a5552','#54464a','#7c6258'][i%3]")
head=r(head,"['#6d9a8a','#7ba79a','#5f8c84'][i%3]","['#8a4f42','#9c5a45','#7a4640'][i%3]")
head=r(head,"const VC=[-9,99]","const VC=[-26,30,78]");head=r(head,"lam('#7d5a55')","lam('#5a3a3a')")
head=r(head,"color:'#fff',emissive:'#8fb0c0'","color:'#e8a878',emissive:'#8a4a30'")
