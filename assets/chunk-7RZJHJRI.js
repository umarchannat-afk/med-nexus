import{b as t}from"./chunk-PI5PSWB3.js";var k=["saudi","hajj","ramadan","ethics","public","genetic"],s=(a,o)=>t.string().trim().min(a).max(o),l=t.array(t.number().int().positive()).max(6).default([]),y=t.object({tag:t.enum(k).catch("saudi"),title:s(3,90),text:s(10,520),check:t.boolean().default(!1),pages:l}),w=t.object({tempt:s(3,240),truth:s(3,240),why:s(5,420),pages:l}),f=t.object({stem:s(30,900),options:t.array(s(1,200)).min(4).max(5),answer:t.number().int().min(0).max(4),why:s(10,640),pages:l}),A=t.object({why:s(20,640),points:t.array(y).min(3).max(7),traps:t.array(w).min(2).max(6),mcqs:t.array(f).min(2).max(5)}),v=`Write the "Saudi Lens" for this lecture: how its topics show up for a doctor working in Saudi Arabia and in the SMLE (Saudi Medical Licensing Exam).
Write in simple English: short sentences, everyday words, explain any hard term in a few words.
Return JSON only, in this shape:
{"why":"...","points":[{"tag":"saudi","title":"...","text":"...","check":false,"pages":[3]}],"traps":[{"tempt":"...","truth":"...","why":"...","pages":[5]}],"mcqs":[{"stem":"...","options":["...","...","...","..."],"answer":1,"why":"...","pages":[7]}]}

why: 2\u20133 sentences on why this lecture's topics matter in Saudi practice.
points: 4\u20136 items. tag is one of:
- "saudi": how often it is seen or how it is handled in Saudi hospitals and clinics
- "hajj": Hajj or Umrah (crowds, heat, shared camps and food, vaccines for pilgrims)
- "ramadan": fasting (fitting doses into suhoor and iftar, who should not fast)
- "ethics": consent, privacy, chaperones, same-gender care, end of life, Islamic rulings that change what a doctor does
- "public": vaccines, screening, prevention and public health in Saudi Arabia
- "genetic": consanguinity and inherited conditions common in the region (sickle cell disease, thalassaemia, G6PD deficiency)
Check every angle against the topic: does fasting change it? Do the heat, crowds and exertion of Hajj change it? Does consanguinity matter? Is there an ethical or Islamic rule that changes what the doctor does? Is there a local habit or exposure (for example traditional remedies, kohl, camel milk, the diet)? Include an angle only when the answer is yes, and make it concrete. Never force a link.
text: 1\u20133 practical sentences. check: true when the point depends on a current Saudi guideline or schedule, or goes beyond the lecture.
traps: 3\u20135 items: "tempt" is a wrong answer exam questions tempt students with, "truth" is the right answer, "why" explains it in 1\u20132 sentences.
mcqs: exactly 3 SMLE-style questions set in Saudi Arabia. stem: a short clinical vignette (age, sex, a Saudi city or setting, the key findings) that ends with a question. options: 4 answers. answer: the 0-based index of the right option. why: why it is right and why the most tempting wrong option is wrong.
Rules:
- Base every medical fact on the lecture or on standard, well-established medicine.
- Never give exact prevalence figures, percentages, years or drug doses. Use words like "common" or "a leading cause".
- Do not name a specific Saudi guideline document unless you are sure of it; set check to true instead.
- pages: lecture page numbers that support the item ([] when it goes beyond the lecture).`,d=a=>Array.isArray(a)?a.filter(o=>!!o&&typeof o=="object"):[];function O(a,o){let r=a&&typeof a=="object"?a:null,c=r&&r.lens&&typeof r.lens=="object"?r.lens:r;if(!c)return null;let p=e=>Array.isArray(e)?[...new Set(e.map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=o))].slice(0,6):[],h=(e,n,u,i)=>e.flatMap(j=>{let g=n.safeParse(u(j));return g.success?[g.data]:[]}).slice(0,i),b=h(d(c.points),y,e=>({...e,check:e.check===!0||e.check==="true",pages:p(e.pages)}),7),x=h(d(c.traps),w,e=>({...e,pages:p(e.pages)}),6),S=h(d(c.mcqs),f,e=>{let n=e.answer;if(typeof n=="string"){let i=n.trim();n=/^[A-Ea-e]$/.test(i)?i.toUpperCase().charCodeAt(0)-65:Number(i)}let u=Array.isArray(e.options)?e.options.map(i=>String(i).replace(/^\s*[A-Ea-e][).:]\s+/,"").trim()):[];return{...e,options:u,answer:n,pages:p(e.pages)}},5).filter(e=>e.answer<e.options.length),m=A.safeParse({why:c.why,points:b,traps:x,mcqs:S});return m.success?m.data:null}export{A as a,v as b,O as c};
