/* ============================================================
   Kalo — AI helper
   Calls our own serverless proxy (/api/ai) which talks to
   Google Gemini (AI Studio) using a server-side key. The key
   is NEVER exposed to the browser. Set GEMINI_API_KEY in Vercel.
   An optional image ({mime, data: base64}) is sent for photo
   logging. On hosts without the function, callers fall back.
   ============================================================ */
async function askClaude(prompt,image){
  const body={prompt};
  if(image)body.image=image;
  const res=await fetch("/api/ai",{
    method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify(body)
  });
  if(!res.ok) throw new Error("AI request failed");
  const data=await res.json();
  if(!data || !data.text) throw new Error("empty AI response");
  return data.text;
}
function parseJSON(text){
  const clean=text.replace(/```json/gi,'').replace(/```/g,'').trim();
  const start=clean.indexOf('['), end=clean.lastIndexOf(']');
  return JSON.parse(start>=0?clean.slice(start,end+1):clean);
}
/* shrink a photo on the device before sending (≈1024px JPEG, well under the
   serverless body limit). Returns {url (for preview), mime, b64}. */
function shrinkImage(file,max=1024){
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file);const img=new Image();
    img.onload=()=>{
      const k=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      const data=c.toDataURL('image/jpeg',0.82);
      resolve({url:data,mime:'image/jpeg',b64:data.split(',')[1]});
      URL.revokeObjectURL(url);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('decode'));};
    img.src=url;
  });
}
