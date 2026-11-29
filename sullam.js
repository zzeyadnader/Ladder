const LADDERS = [[13,46],[21,35],[11,17],[15,29],[41,43]];
const SMOKES  = [[34,19],[30,25],[48,40]];

const LINKS = {
  "13-46": {a:"العقل السليم في الجسم السليم", b:"عشان بعيد عن التدخين",
    say:"عقلك وجسمك بيفضلوا سليمين وأقويا لأنك بعيد عن التدخين. أول ما نبعد عن السيجارة، بنطلع لقدام."},
  "21-35": {a:"اختار صحابك", b:"عيش حياتك صح",
    say:"لما تختار صحاب كويسين بيشجعوك على الرياضة والمذاكرة ومش بيعرضوا عليك سجاير، هتعيش حياتك صح ومبسوط."},
  "11-17": {a:"هبعد عن التدخين", b:"صحتي أفضل",
    say:"كل مرة نرفض فيها السيجارة، رئتنا وقلبنا وأسناننا بيفضلوا بصحة أحسن. البعد عن التدخين معناه صحة أفضل."},
  "15-29": {a:"ممنوع التدخين", b:"اذكر ثلاث صفات إيجابية للابتعاد عن التدخين",
    say:"بعد ما نشرح علامة منع التدخين، الطفل يطلع لمربع ٢٩ ويقول ٣ حاجات حلوة بتحصل لما نبعد عن التدخين، أو ٣ صفات في نفسه تساعده يرفض. مثلاً: نَفَسي طويل في الكورة، ريحتي حلوة، بوفّر فلوسي، أنا شجاع."},
  "41-43": {a:"اعرف حقوقك", b:"أقول لا للتدخين",
    say:"من حقك ترفض أي حاجة تضرك، ومن حقك تتنفس هوا نضيف. ولأنك عارف حقك، تقدر تقول للتدخين لأ بثقة."},
  "34-19": {a:"بدايتها اخترت إدمانك", b:"نهايتها ضيعت أمانك",
    say:"لما نرفض السجاير والمخدرات من البداية بنحمي نفسنا، لأن الإدمان ممكن يأثر على الصحة والتعليم والعلاقات بالأسرة والأصحاب. واللي عنده مشكلة مع الإدمان يقدر يطلب المساعدة ويتعالج."},
  "30-25": {a:"لو بدايتها كانت سيجارة", b:"يبقى نهايتها أكيد خسارة",
    say:"تجربة السيجارة ممكن تكون بداية عادة ضارة، والتدخين ممكن يخلينا نخسر حاجات مهمة زي صحتنا وفلوسنا ونشاطنا. عشان كده نقول لأ من البداية."},
  "48-40": {a:"لو بالإدمان هتذاكر", b:"عمرك ما هتبقى فاكر",
    say:"فيه ناس فاكرة إن السيجارة أو المخدرات بتساعد في المذاكرة، وده كلام غلط. النجاح بييجي بالمذاكرة والنوم الكويس وتنظيم الوقت، مش بحاجة ممكن تأثر على التركيز والذاكرة."}
};

const SQ = {
  1:{t:"أنت أقوى من المخدرات", start:true,
    msg:"الإنسان عنده قوة وقدرة إنه يرفض أي حاجة تضره.",
    say:"أنت أقوى من أي حد يحاول يقنعك تعمل حاجة غلط، ومش لازم توافق على حاجة لمجرد إن أصحابك بيعملوها. وعشان كده هنتعلم في اللعبة دي حاجات كتير تساعدنا في حياتنا: إزاي ناخد قراراتنا، ونعرف حقوقنا وواجباتنا."},
  3:{t:"اسمع أنصت تحدث",
    msg:"التواصل الجيد بيساعدنا نفهم بعض ونعبّر عن نفسنا. والتعبير عن المشاعر وطلب المساعدة أحسن من كتمان المشكلة أو اللجوء لسلوك ضار.",
    say:"لما حد يكلمك اسمعه كويس، ولما تكون مضايق أو عندك مشكلة اتكلم مع شخص تثق فيه بدل ما تكتم جواك. وماتلجأش لحاجة تضرك زي السيجارة عشان تنسى المشكلة.",
    q:"لو عندك مشكلة في المدرسة، ممكن تحكي لمين؟"},
  7:{t:"بمارس رياضتي",
    msg:"الرياضة وسيلة صحية لاستغلال الوقت والمحافظة على الجسم.",
    say:"بدل ما تقضي كل وقتك في حاجات مش مفيدة، العب كورة أو اجري أو مارس رياضة بتحبها. الرياضة بتقوّي جسمك وبتخليك نشيط.",
    smoke:"الرياضة والتدخين مايتجمعوش: التدخين بيأثر على صحة الرئتين والتنفس، وده ممكن يخلي ممارسة الرياضة أصعب. عشان كده الرياضة والبعد عن التدخين بيساعدونا نحافظ على صحتنا.",
    q:"إيه الرياضة اللي بتحب تلعبها؟"},
  8:{t:"حب التجربة",
    msg:"حب اكتشاف الحاجات الجديدة والتجارب المفيدة.",
    say:"جرّب تتعلم رياضة جديدة أو ترسم أو تلعب لعبة مفيدة. بس مش كل حاجة جديدة نجربها؛ فيه تجارب ممكن تأذينا، زي تجربة السجاير أو المخدرات.",
    q:"إيه حاجة جديدة نفسك تتعلمها؟"},
  9:{t:"أسرتي حياتي",
    msg:"الأسرة مصدر للحب والأمان والدعم.",
    say:"أسرتك بتحبك وبتخاف عليك، ولما تواجهك مشكلة ماتخافش تحكي لحد كبير تثق فيه من أسرتك.",
    smoke:"ولو حد عرض عليك سيجارة أو ضغط عليك تجربها، أسرتك أول ناس تحكيلهم.",
    q:"مين الشخص اللي بتحس بالأمان لما تتكلم معاه؟"},
  11:{t:"هبعد عن التدخين",
    msg:"السيجارة فيها مواد ضارة بتأثر على صحة الإنسان.",
    say:"السيجارة مش مجرد ورق بيتحرق؛ الدخان اللي بيطلع منها فيه مواد ضارة بتدخل الجسم وبتأثر على الرئتين والأسنان والصحة. عشان كده الأفضل نبعد عنها ونحافظ على جسمنا.",
    q:"ليه لازم نحافظ على رئتينا ونبعد عن دخان السجائر؟"},
  13:{t:"عقل سليم جسم سليم",
    msg:"صحة الجسم والعقل مرتبطين ببعض.",
    say:"لما ناكل كويس وننام كويس ونهتم بصحتنا ونبعد عن التدخين والمخدرات، بنساعد جسمنا وعقلنا يكونوا أقوى.",
    q:"إيه الحاجات اللي نعملها عشان نحافظ على صحتنا؟"},
  15:{t:"لوجو ممنوع التدخين", short:"🚭 ممنوع التدخين",
    msg:"العلامة معناها ممنوع التدخين، وإننا لازم نحافظ على الأماكن العامة ونحمي نفسنا والناس من الدخان.",
    say:"نوري الطفل العلامة ونسأله: شفتها فين قبل كده؟ (المدرسة، المستشفى، المواصلات). ونقول إن العلامة دي موجودة عشان تحمي الناس من الدخان، حتى اللي مش بيدخنوا."},
  16:{t:"اسأل واستفسر",
    msg:"ماتصدقش أي معلومة تسمعها من غير ما تتأكد منها.",
    say:"لو حد قالك إن التدخين مش مضر، أو إن تجربة المخدرات مرة واحدة مش هتأثر عليك، ماتصدقش الكلام ده. اسأل شخص متخصص أو شخص كبير تثق فيه.",
    q:"لو سمعت معلومة ومش متأكد إنها صح، تعمل إيه؟"},
  17:{t:"صحتي أفضل",
    msg:"الحفاظ على الصحة بيخلينا نعيش بشكل أفضل.",
    say:"لما تبعد عن السجاير والمخدرات وتهتم بأكلك ونومك وحركتك، بتدي جسمك فرصة يعيش بصحة أفضل.",
    q:"إيه أهم حاجة ممكن تعملها النهارده عشان تحافظ على صحتك؟"},
  18:{t:"الرياضة قوة وحياة",
    msg:"الرياضة بتقوّي الجسم وبتنمّي الإرادة والانضباط.",
    say:"الرياضة بتعلمنا الصبر والالتزام، وبتخلينا نستغل وقتنا في حاجة مفيدة بدل العادات الضارة زي التدخين.",
    q:"هل الرياضة ممكن تساعدنا نكوّن صداقات جديدة ونبعد عن وقت الفراغ؟"},
  19:{t:"نهايتها ضيعت أمانك", img:true,
    msg:"الإدمان ممكن يأثر على صحة الإنسان وحياته وعلاقاته بالناس.",
    say:"لما الإنسان يواجه مشكلة مع الإدمان، ممكن يتأثر تعليمه وصحته وعلاقاته بأسرته وأصحابه، لكنه يقدر يطلب المساعدة ويتعالج ويرجع يبني حياته.",
    q:"إيه الحاجات المهمة اللي لازم نحافظ عليها في حياتنا؟"},
  21:{t:"اختار صحابك",
    msg:"الصديق ممكن يكون له تأثير إيجابي أو سلبي عليك.",
    say:"اختار صاحبك اللي يشجعك على المذاكرة والرياضة والأخلاق الحلوة، مش اللي يضغط عليك تعمل حاجة تضرك زي السيجارة.",
    q:"إيه الصفات اللي تحب تكون موجودة في صاحبك؟"},
  23:{t:"فكر في خطواتك القادمة",
    msg:"قبل ما تعمل أي حاجة، فكّر في نتيجتها.",
    say:"قبل ما تاخد قرار، اسأل نفسك: هل الحاجة دي مفيدة ليا؟ هل ممكن تضرني؟ وإيه اللي ممكن يحصل بعدها؟",
    q:"لو حد عرض عليك سيجارة، إيه أول حاجة لازم تفكر فيها؟"},
  25:{t:"يبقى نهايتها أكيد خسارة", img:true,
    msg:"التدخين ممكن يضر الصحة ويأثر على حياة الإنسان.",
    say:"التدخين ممكن يخلينا نخسر حاجات مهمة زي صحتنا وفلوسنا ونشاطنا. عشان كده نحافظ على نفسنا ونختار الطريق الصحي.",
    q:"إيه أهم حاجة في حياتك وعايز تحافظ عليها؟"},
  27:{t:"أنا حر في تصرفاتي",
    msg:"من حقك تختار، لكن لازم تحترم صحة وحقوق الآخرين.",
    say:"مش معنى إن صاحبك عمل حاجة غلط إنك تقلده. أنت تقدر تختار الصح بنفسك. وكمان لو شخص بيدخن، الدخان ممكن يضر الناس اللي حواليه حتى لو هما مش بيدخنوا، وده اسمه التدخين السلبي.",
    q:"إزاي نحافظ على نفسنا وعلى الناس اللي حوالينا؟"},
  29:{t:"اذكر ثلاث صفات إيجابية",
    msg:"كل طفل عنده مميزات ونقاط قوة.",
    say:"خلي الطفل يقول ٣ صفات حلوة في نفسه (شجاع، أمين، متعاون، مجتهد) أو ٣ حاجات حلوة بتحصل لما نبعد عن التدخين. ده بيقوّي ثقته بنفسه ويساعده يرفض ضغط الآخرين."},
  30:{t:"لو بدايتها كانت سيجارة", img:true,
    msg:"تجربة السيجارة ممكن تكون بداية عادة ضارة، والأفضل نرفضها من البداية.",
    say:"ممكن حد يقولك جرب سيجارة واحدة، لكن أنت مش محتاج تجرب حاجة ممكن تضر صحتك. قول لأ من البداية وحافظ على نفسك.",
    q:"لو حد عرض عليك سيجارة وقالك إنها مجرد تجربة، هترد عليه بإيه؟"},
  32:{t:"وجه نصيحة لمدخن",
    msg:"ننصح غيرنا يبعد عن التدخين ونشجعه يحافظ على صحته.",
    say:"خلي الطفل يتخيل إن فيه شخص بيدخن، واطلب منه يوجه له نصيحة بأسلوب محترم. مثال: «حافظ على صحتك، التدخين بيضر جسمك، وتقدر تطلب المساعدة عشان تبطله». مانسخرش من الشخص المدخن ولا نلومه، لكن نشجعه يطلب المساعدة."},
  34:{t:"بدايتها اخترت إدمانك", img:true,
    msg:"الابتعاد عن التدخين والمخدرات واختيار السلوكيات الصحية بيساعدنا نحمي نفسنا.",
    say:"فيه اختيارات ممكن تضر صحتنا وحياتنا، زي تجربة السجائر والمخدرات. عشان كده لازم نتعلم نرفضها ونطلب المساعدة من شخص كبير نثق فيه لو تعرضنا لضغط.",
    q:"إيه الاختيارات اللي تساعدنا نحافظ على صحتنا ومستقبلنا؟"},
  35:{t:"عيش حياتك صح",
    msg:"الحياة الحلوة بتكون بالصحة والنجاح والأنشطة المفيدة.",
    say:"تقدر تستمتع بوقتك مع أصحابك، وتلعب وتضحك وتسافر وتحقق أحلامك من غير تدخين أو مخدرات.",
    q:"إيه الحاجات اللي بتخليك مبسوط من غير ما تضر صحتك؟"},
  36:{t:"قبل حياتك ما تنهار بإيدك تاخد القرار",
    msg:"التفكير في نتائج اختياراتنا بيساعدنا ناخد قرارات صح.",
    say:"قبل ما تعمل أي حاجة، فكر هل هي مفيدة ليك ولا ممكن تضرك؟ ولو حد عرض عليك حاجة زي السيجارة، تقدر ترفض وتختار اللي يحافظ على صحتك.",
    q:"ليه مهم نفكر قبل ما ناخد أي قرار؟"},
  38:{t:"أدمن حياتك",
    msg:"يعني خلي حياتك مليانة حاجات مفيدة. ممارسة الأنشطة المفيدة والهوايات بتساعدنا نبني حياة صحية وسعيدة.",
    say:"بدل ما تضيع وقتك في عادات تضرك، استمتع بحياتك واتعلم رياضة جديدة أو ارسم أو اقرأ أو العب مع أصحابك. اختار الحاجات اللي تساعدك تكبر وتحقق أحلامك.",
    q:"إيه الهواية أو النشاط اللي بتحب تعمله وعايز تتعلمه أكتر؟"},
  40:{t:"عمرك ما هتبقى فاكر", img:true,
    msg:"بعض المواد المخدرة ممكن تأثر على التركيز والذاكرة والتعلم.",
    say:"عقلنا مهم جداً في التعلم وتذكر المعلومات. عشان نحافظ عليه، نهتم بالنوم والأكل الصحي والرياضة ونبعد عن التدخين والمخدرات.",
    q:"إيه الحاجات اللي بتساعدك تركز وتفتكر دروسك؟"},
  41:{t:"اعرف حقوقك",
    msg:"من حق الطفل يعيش في بيئة آمنة ويحافظ على صحته، ومن حقه يرفض أي حاجة تضره.",
    say:"من حقك تقول لأ لأي شخص يحاول يجبرك على حاجة غلط، ومن حقك تطلب المساعدة من شخص كبير تثق فيه. ومن حقك كمان تتنفس هوا نضيف من غير دخان.",
    q:"لو حد ضغط عليك تعمل حاجة مش عايزها، تقدر تستعين بمين؟"},
  42:{t:"أنت البطل",
    msg:"البطل الحقيقي هو اللي يحافظ على نفسه وياخد القرار الصح.",
    say:"البطل مش اللي يجرب السجاير عشان يثبت إنه كبير؛ البطل هو اللي يعرف يقول لأ ويحمي نفسه.",
    q:"في رأيك، مين الشجاع: اللي يقلد أصحابه ولا اللي يرفض الغلط؟"},
  43:{t:"أقول لا للتدخين",
    msg:"نتعلم الرفض وماننساقش ورا ضغط الآخرين.",
    say:"لو حد قالك جرب سيجارة، مش محتاج تبرر كتير. قول: «لأ، أنا مش عايز أضر صحتي». درّب الأطفال يقولوا جملة رفض واضحة بصوت عالي: «لأ، أنا بحافظ على صحتي»."},
  44:{t:"خطط لمستقبلك",
    msg:"وجود هدف في الحياة بيساعدنا ناخد قرارات صح.",
    say:"فكّر نفسك تبقى إيه لما تكبر، واشتغل على حلمك. ماتسمحش لحاجة زي التدخين تضيّع مستقبلك.",
    q:"نفسك تبقى إيه لما تكبر؟"},
  46:{t:"عشان بعيد عن التدخين",
    msg:"الوقاية بتبدأ بالابتعاد عن المواقف اللي ممكن تعرضنا للتدخين.",
    say:"لو كنت في مكان فيه ناس بتدخن، حاول تروح لمكان فيه هواء نضيف. ولو حد عرض عليك سيجارة، ارفض واستعين بشخص كبير تثق فيه.",
    q:"لو كنت في مكان فيه دخان سجائر، هتعمل إيه؟"},
  48:{t:"لو بالإدمان هتذاكر", img:true,
    msg:"التدخين والمخدرات مش وسيلة لتحسين التركيز أو النجاح في الدراسة.",
    say:"لو عايز تنجح وتتفوق، اهتم بمذاكرتك ونومك ونظم وقتك. ماتصدقش أي حد يقولك إن السيجارة أو المخدرات هتساعدك تركز أو تنجح.",
    q:"إيه الطرق الصحية اللي ممكن تساعدك تركز في المذاكرة؟"},
  49:{t:"16023", finish:true,
    msg:"آخر مربع في اللعبة: الشخص اللي وقع في مشكلة إدمان مش حياته انتهت؛ فيه علاج ومساعدة وأمل في التعافي.",
    say:"«تخيلوا إن فيه شخص عنده مشكلة ومش عارف يحلها لوحده، هل نقول له خلاص مفيش أمل؟ لأ طبعاً، فيه ناس متخصصة تقدر تساعده وتوفر له العلاج. في مصر فيه خط ساخن رقمه ١٦٠٢٣، تابع لصندوق مكافحة وعلاج الإدمان والتعاطي، بيساعد اللي عندهم مشكلة مع المخدرات وأسرهم يوصلوا للعلاج المناسب بسرية ومجاناً». «ولو عرفت إن فيه شخص عنده مشكلة مع المخدرات، ماتحاولش تحل المشكلة لوحدك، وماتسخرش منه. شجعه إنه يطلب المساعدة، واحكي لشخص كبير تثق فيه».",
    points:["الإدمان مشكلة ممكن تتعالج.","الشخص المدمن محتاج مساعدة، مش سخرية أو تنمر.","طلب العلاج مش عيب ولا ضعف.","الأسرة لازم تشجع الشخص على العلاج.","فيه جهات متخصصة بتقدم المساعدة بسرية ومجاناً."]}
};

const TILE = ["--t0","--t1","--t2","--t3","--t4","--t5","--t6"];
const linkOf = {};
LADDERS.forEach(([a,b])=>{linkOf[a]={type:"l",role:"start",other:b,key:a+"-"+b};linkOf[b]={type:"l",role:"end",other:a,key:a+"-"+b};});
SMOKES.forEach(([a,b])=>{linkOf[a]={type:"s",role:"start",other:b,key:a+"-"+b};linkOf[b]={type:"s",role:"end",other:a,key:a+"-"+b};});

function pos(n){const r=Math.floor((n-1)/7);const i=(n-1)%7;const c=r%2===0?i:6-i;return {r,c};}
function center(n){const {r,c}=pos(n);return [c*100+50,(6-r)*100+50];}
const ar = n => String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);

const board=document.getElementById("board");
const overlay=document.getElementById("overlay");
const panel=document.getElementById("panel");
const cells={};

for(let n=1;n<=49;n++){
  const d=SQ[n]; const {r,c}=pos(n); const L=linkOf[n];
  const el=document.createElement(d?"button":"div");
  el.className="cell"+(d?"":" empty")+(d&&d.img?" img":"")+(d&&d.finish?" finish":"")+(L&&L.role==="start"?(L.type==="l"?" ls":" ss"):"");
  el.style.gridRow=7-r; el.style.gridColumn=c+1;
  el.style.setProperty("--c",`var(${TILE[(n*3+r)%7]})`);
  el.innerHTML=`<span class="n">${n}</span>`+(d?`<span class="t">${d.short||d.t}</span>`:"")+(L&&L.role==="start"?`<span class="tag">${L.type==="l"?"▲":"▼"}</span>`:"");
  if(d){el.type="button";el.setAttribute("aria-label",`مربع ${n}: ${d.t}`);el.addEventListener("click",()=>select(n,true));}
  board.appendChild(el); cells[n]=el;
}

/* draw ladders + snakes in real pixel coordinates, redrawn on resize */
const NS="http://www.w3.org/2000/svg";
function mk(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function cc(n){const b=board.getBoundingClientRect(),r=cells[n].getBoundingClientRect();return [r.left-b.left+r.width/2,r.top-b.top+r.height/2,r.width,r.height];}
function drawLadder(a,b,u){
  const [x1,y1]=cc(a),[x2,y2]=cc(b);
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,hw=u*.15,px=-uy*hw,py=ux*hw;
  // extend a bit beyond centers
  const e=u*.18,sx=x1-ux*e,sy=y1-uy*e,ex=x2+ux*e,ey=y2+uy*e;
  const g=mk("g",{"data-key":a+"-"+b,class:"ladder"},overlay);
  const rail=u*.075, rung=u*.055;
  const lines=[];
  const step=u*.26;
  for(let t=step*.6;t<len+e*2-step*.3;t+=step){const cx=sx+ux*t,cy=sy+uy*t;lines.push([cx+px,cy+py,cx-px,cy-py,rung]);}
  lines.push([sx+px,sy+py,ex+px,ey+py,rail],[sx-px,sy-py,ex-px,ey-py,rail]);
  // outline pass, then wood pass, then highlight
  lines.forEach(([a1,b1,a2,b2,w])=>mk("line",{x1:a1,y1:b1,x2:a2,y2:b2,stroke:"var(--ink)","stroke-width":w+u*.04,"stroke-linecap":"round",opacity:.75},g));
  lines.forEach(([a1,b1,a2,b2,w])=>mk("line",{x1:a1,y1:b1,x2:a2,y2:b2,stroke:"var(--wood)","stroke-width":w,"stroke-linecap":"round"},g));
  lines.slice(-2).forEach(([a1,b1,a2,b2,w])=>mk("line",{x1:a1,y1:b1,x2:a2,y2:b2,stroke:"#fff","stroke-width":w*.28,"stroke-linecap":"round",opacity:.35},g));
}
function drawSnake(a,b,u){
  const [x1,y1]=cc(a),[x2,y2]=cc(b);
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
  const waves=Math.max(1.5,Math.round(len/(u*1.15))+.5),amp=u*.32,N=90;
  const P=[];
  for(let i=0;i<=N;i++){const t=i/N,env=Math.sin(Math.PI*Math.min(1,t*1.15)) ,o=amp*Math.sin(t*Math.PI*waves)*(.35+.65*env);P.push([x1+dx*t+nx*o,y1+dy*t+ny*o]);}
  const W=t=>u*(.2-.16*t);
  const L=[],R=[];
  P.forEach((p,i)=>{const q=P[Math.min(N,i+1)],o=P[Math.max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1];const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;const w=W(i/N)/2;L.push([p[0]-ty*w,p[1]+tx*w]);R.push([p[0]+ty*w,p[1]-tx*w]);});
  const pts=L.concat(R.reverse()).map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
  const g=mk("g",{"data-key":a+"-"+b,class:"snake"},overlay);
  mk("polygon",{points:pts,fill:"var(--smoke)",stroke:"var(--ink)","stroke-width":u*.03,"stroke-linejoin":"round"},g);
  // spine pattern
  mk("polyline",{points:P.slice(6,N-4).map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" "),fill:"none",stroke:"var(--smoke-soft)","stroke-width":u*.045,"stroke-linecap":"round","stroke-dasharray":`${u*.05} ${u*.11}`},g);
  // head at start
  const [hx,hy]=P[0],[qx,qy]=P[3];let tx=hx-qx,ty=hy-qy;const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;
  const hr=u*.15,cx=hx+tx*hr*.35,cy=hy+ty*hr*.35,ang=Math.atan2(ty,tx)*180/Math.PI;
  mk("path",{d:`M${cx+tx*hr*1.1} ${cy+ty*hr*1.1} l${tx*hr*.6-ty*hr*.25} ${ty*hr*.6+tx*hr*.25} M${cx+tx*hr*1.1} ${cy+ty*hr*1.1} l${tx*hr*.6+ty*hr*.25} ${ty*hr*.6-tx*hr*.25} M${cx+tx*hr*.8} ${cy+ty*hr*.8} L${cx+tx*hr*1.1} ${cy+ty*hr*1.1}`,stroke:"var(--smoke)","stroke-width":u*.025,"stroke-linecap":"round",fill:"none"},g);
  mk("ellipse",{cx,cy,rx:hr*1.05,ry:hr*.8,transform:`rotate(${ang} ${cx} ${cy})`,fill:"var(--smoke)",stroke:"var(--ink)","stroke-width":u*.03},g);
  [1,-1].forEach(s=>{const ex=cx+tx*hr*.3-ty*hr*.42*s,ey=cy+ty*hr*.3+tx*hr*.42*s;mk("circle",{cx:ex,cy:ey,r:hr*.24,fill:"#fff"},g);mk("circle",{cx:ex+tx*hr*.07,cy:ey+ty*hr*.07,r:hr*.12,fill:"#1C2830"},g);});
}
function drawAll(){
  overlay.innerHTML="";
  const b=board.getBoundingClientRect();overlay.setAttribute("viewBox",`0 0 ${b.width} ${b.height}`);
  const u=cells[1].getBoundingClientRect().width;
  LADDERS.forEach(([a,c])=>drawLadder(a,c,u));
  SMOKES.forEach(([a,c])=>drawSnake(a,c,u));
  const sel=board.querySelector(".cell.sel");if(sel){const L=linkOf[+sel.querySelector(".n").textContent];overlay.querySelectorAll("g").forEach(g=>g.classList.toggle("on",!!L&&g.dataset.key===L.key));}
}
drawAll();
if(window.ResizeObserver) new ResizeObserver(()=>drawAll()).observe(board); else addEventListener("resize",drawAll);
if(document.fonts) document.fonts.ready.then(drawAll);

function kindLabel(n){
  const L=linkOf[n], d=SQ[n];
  if(d.finish) return `<span class="kind s">النهاية</span>`;
  if(d.start) return `<span class="kind">البداية</span>`;
  if(!L) return `<span class="kind">رسالة</span>`;
  const t=L.type==="l"?"سلم":"دخان";
  return `<span class="kind ${L.type}">${L.role==="start"?"بداية "+t:"نهاية "+t} · مربوط بمربع ${L.other}</span>`;
}

function render(n){
  const d=SQ[n], L=linkOf[n];
  panel.style.setProperty("--c",cells[n].style.getPropertyValue("--c"));
  let h=`<div class="top"><div class="num">${n}</div><div><h3>${d.finish?"الخط الساخن":d.t}</h3>${kindLabel(n)}</div></div>`;
  if(d.finish) h+=`<p style="margin-bottom:10px"><span class="hotline">16023</span></p>`;
  h+=`<div class="block"><h4>الرسالة</h4><p>${d.msg}</p></div>`;
  h+=`<div class="block"><h4>${d.finish?"نقول للأطفال":"توصيلها للطفل"}</h4><p>${d.say}</p></div>`;
  if(d.smoke) h+=`<div class="block"><h4>الربط بالتدخين</h4><p>${d.smoke}</p></div>`;
  if(d.points) h+=`<div class="block"><h4>الطفل يخرج بإيه</h4><ul>${d.points.map(p=>`<li>${p}</li>`).join("")}</ul></div>`;
  if(d.q) h+=`<div class="block q"><h4>سؤال للمناقشة</h4><p>${d.q}</p></div>`;
  if(L){
    const k=LINKS[L.key], isL=L.type==="l";
    const how = L.role==="start"
      ? (isL?`اشرح المربع ده، واطلع مع الطفل السلم لمربع ${L.other} وكمّل الجملة.`:`اشرح المربع ده، وانزل مع الطفل مع الدخان لمربع ${L.other} وكمّل الجملة.`)
      : (isL?`الطفل طالع هنا من مربع ${L.other}. كمّل الجملة اللي بدأتها هناك.`:`الطفل نازل هنا من مربع ${L.other}. كمّل الجملة اللي بدأتها هناك.`);
    h+=`<div class="link ${L.type}"><h4>${isL?"السلم":"الدخان"}: الجملة اللي بتربط المربعين</h4>
      <p class="phrase">${k.a}<span class="arr">←</span>${k.b}</p>
      <p>${how}</p><p>${k.say}</p>
      <button class="go" type="button" data-go="${L.other}">روح لمربع ${L.other} ${L.role==="start"?(isL?"▲":"▼"):"↩"}</button></div>`;
  }
  panel.innerHTML=h;
}

function select(n,scroll){
  Object.values(cells).forEach(c=>c.classList.remove("sel","pair"));
  cells[n].classList.add("sel");
  const L=linkOf[n];
  overlay.classList.toggle("focus",!!L);
  overlay.querySelectorAll("g").forEach(g=>g.classList.toggle("on",!!L&&g.dataset.key===L.key));
  if(L) cells[L.other].classList.add("pair");
  render(n);
  if(scroll && matchMedia("(max-width:960px)").matches) panel.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
}

panel.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){const n=+b.dataset.go;select(n,false);cells[n].focus({preventScroll:true});}});
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{const n=+b.dataset.open;select(n,false);document.getElementById("board-h").scrollIntoView({behavior:"smooth"});}));

/* tabs */
const tabs=[...document.querySelectorAll(".step-btn")];
function showTab(t){tabs.forEach(x=>{const on=x===t;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute("aria-controls")).hidden=!on;});}
tabs.forEach((t,i)=>{t.addEventListener("click",()=>showTab(t));t.addEventListener("keydown",e=>{
  if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();
  const dir=e.key==="ArrowLeft"?1:-1;const nt=tabs[(i+dir+tabs.length)%tabs.length];showTab(nt);nt.focus();});});
showTab(tabs[0]);

/* initial state: guidance in panel */
panel.innerHTML=`<div class="empty-state"><h3>اختار مربع</h3><p>اضغط على أي مربع ملوّن في اللوحة، وهيظهر هنا شرحه: الرسالة، تقولها للطفل إزاي، وسؤال للمناقشة. المربعات الفاضية مالهاش شرح.</p><p style="margin-top:10px">جرّب مربع <button class="linkbtn" data-go="13">١٣</button> عشان تشوف شرح سلم، أو مربع <button class="linkbtn" data-go="34">٣٤</button> عشان تشوف شرح دخان.</p></div>`;
