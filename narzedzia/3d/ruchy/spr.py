from clips import *
NO=np.array([0,0,0])
for n in('przyjecie_dolem','obrona_niska','odbicie_palcami','wystawa_za_glowe','atak','kiwka','zagrywka_szybujaca','zagrywka_z_wyskoku'):
    c=[q for q in C if q.name==n][0];solve(c);t,k,_,_=c.ball[0];i=int(round(t*FPS));J=c.JW[i];p=ballpos(c,i,k);P=c.sample()
    print('>>',n,'t',i/FPS,'pilka',p.round(3),'bez skoku y',round(p[1]-P['jy'][i],3),'hz',P['hz'][i],'nadg-glowa',round(J['LeftHand'][1]-J['Head'][1],3),'nadg',J['LeftHand'].round(3),J['RightHand'].round(3),'skret',round(c.maxtw))
