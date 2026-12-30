(()=>{
  const KEY='BP7pJyHGH5noVzAWgO6L_5KQSux2DqoROD0f4s6Unb7cGry6hRhsydcWNB6Slctz_NzjWZ61Rj7qb4TaWq2VGHg';
  const b=document.createElement('button');
  b.className='main';
  b.textContent='🔔 تفعيل الإشعارات';
  document.getElementById('tools').prepend(b);

  b.onclick=async()=>{
    if(!('Notification' in window)||!('serviceWorker' in navigator))
      return alert('جهازك لا يدعم الإشعارات. في الآيفون أضف التطبيق إلى الشاشة الرئيسية أولاً.');
    try{
      if(await Notification.requestPermission()!=='granted')
        return alert('لم يتم السماح بالإشعارات.');
      const reg=await navigator.serviceWorker.ready;
      const token=await firebase.messaging().getToken({vapidKey:KEY,serviceWorkerRegistration:reg});
      if(firebase.auth().currentUser) prompt('انسخ رمز جهازك للتجربة:',token);
      else alert('تم تفعيل الإشعارات ✅');
    }catch(e){alert('تعذّر التفعيل: '+e.message)}
  };
})();

