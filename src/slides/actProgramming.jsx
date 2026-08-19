import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const L = [
  [['Programming Is Precise Communication','برنامه‌نویسی یعنی ارتباط دقیق'],['Programs turn intent into exact input, process, and output instructions.','برنامه هدف را به دستورهای دقیق ورودی، پردازش و خروجی تبدیل می‌کند.'],['input','process','output'],[['Receive data','Apply instructions','Return a result'],['دریافت داده','اجرای دستورها','برگرداندن نتیجه']],['const name = input();','const greeting = `Hello ${name}`;','print(greeting);'],'pipeline'],
  [['Languages Serve Different Jobs','زبان‌ها برای کارهای متفاوت ساخته شده‌اند'],['Choose by the problem, ecosystem, runtime, and constraints—not popularity alone.','براساس مسئله، اکوسیستم، محیط اجرا و محدودیت انتخاب کنید، نه فقط محبوبیت.'],['JavaScript','Python','C++','SQL'],[['Web interfaces and servers','Automation, data, and AI','Systems and performance','Relational data queries'],['رابط وب و سرور','اتوماسیون، داده و هوش مصنوعی','سیستم و کارایی','پرس‌وجوی داده']],['button.addEventListener("click", run);','results = analyze(data)','std::cout << result;','SELECT name FROM users;'],'languages'],
  [['Language Types Change How Code Runs','نوع زبان روش اجرای کد را تغییر می‌دهد'],['Compiled, interpreted, and virtual-machine languages take different paths to a result.','زبان‌های کامپایل‌شده، تفسیری و ماشین مجازی مسیرهای متفاوتی تا نتیجه دارند.'],['compiled','interpreted / JIT','virtual machine'],[['C++ and Rust compile to native machine code','Python interprets code; JavaScript engines use JIT','Java and C# run portable bytecode on a VM'],['C++ و Rust به کد ماشین کامپایل می‌شوند','Python کد را تفسیر و JavaScript از JIT استفاده می‌کند','Java و C#، bytecode را روی ماشین مجازی اجرا می‌کنند']],[`// C++ — compiled ahead of time\n#include <iostream>\nint main() {\n  std::cout << "Hello";\n}`,`# Python — interpreted at runtime\nmessage = "Hello"\nprint(message)`,`// Java — compiled to JVM bytecode\nclass Main {\n  public static void main(String[] args) {\n    System.out.println("Hello");\n  }\n}`],'runtime'],
  [['Syntax, Semantics, and Errors','سینتکس، معنا و خطا'],['Syntax is grammar; semantics is meaning. Valid code can still produce a wrong result.','سینتکس دستور زبان و semantics معناست؛ کد معتبر هم می‌تواند نتیجهٔ اشتباه بدهد.'],['syntax error','runtime error','logic error'],[['Invalid grammar','Failure while running','Runs with a wrong answer'],['دستور زبان نامعتبر','شکست هنگام اجرا','اجرا با نتیجهٔ اشتباه']],[`// JS syntax error\nconst total = ;\n\n# Python syntax error\ntotal =`,'// JS: TypeError at runtime\nuser.name.toUpperCase()\n\n# Python: AttributeError\nuser_name.upper()  # user_name is None','// JS: wrong result\nconst area = width + height;\n\n# Python: wrong result\narea = width + height  # should be *'],'errors'],
  [['Variables Give Values a Name','متغیرها به مقدارها نام می‌دهند'],['A variable connects a meaningful name to a value the program can use.','متغیر نامی معنادار را به مقداری قابل استفاده وصل می‌کند.'],['name','score','isOnline'],[['Text value','Numeric value','True/false state'],['مقدار متنی','مقدار عددی','وضعیت درست/غلط']],[`// JavaScript\nconst name = "Hosein";\n\n# Python\nname = "Hosein"`,`// JavaScript\nlet score = 24;\n\n# Python\nscore = 24`,`// JavaScript\nconst isOnline = true;\n\n# Python\nis_online = True`],'variables'],
  [['Primitive vs Reference Types in Memory','نوع‌های Primitive و Reference در حافظه'],['Primitives copy a value; objects copy a reference. The stack/heap diagram is a useful runtime model, not a JavaScript specification guarantee.','Primitive مقدار را کپی می‌کند؛ object آدرس مرجع را. مدل stack/heap برای فهم runtime مفید است اما تضمین specification جاوااسکریپت نیست.'],['primitive','reference'],[['string, number, bigint, boolean, undefined, symbol, and null. Immutable values are copied by value and are commonly stack/register optimized.','object, array, function, Date, Map, and Set. A variable holds a reference; the object usually lives on the heap and references are copied.'],['string، number، bigint، boolean، undefined، symbol و null. مقدارهای تغییرناپذیر با value کپی می‌شوند و معمولاً در stack/register بهینه می‌شوند.','object، array، function، Date، Map و Set. متغیر reference را نگه می‌دارد؛ object معمولاً در heap است و reference کپی می‌شود.']],[`// Primitive — copied by value\nlet a = 10;\nlet b = a;\nb = 20;\n// a: 10, b: 20`, `// Reference — reference is copied\nconst userA = { name: "Hosein" };\nconst userB = userA;\nuserB.name = "Sara";\n// userA.name is now "Sara"`],'memory'],
  [['Operators Build Expressions','عملگرها عبارت می‌سازند'],['Expressions combine values through arithmetic, comparison, and logic.','عبارت‌ها با محاسبه، مقایسه و منطق مقدار تازه می‌سازند.'],['arithmetic','comparison','logical'],[['+ − × ÷ and remainder','Equal, greater, or smaller','AND, OR, and NOT'],['محاسبات عددی','برابر، بزرگ‌تر یا کوچک‌تر','AND، OR و NOT']],['price * quantity','score >= 80','isLoggedIn && isAdmin'],'operators'],
  [['Collections Store Multiple Values','مجموعه‌ها چند مقدار نگه می‌دارند'],['An array is an ordered vertical list; every boxed value has a numeric index.','آرایه یک فهرست عمودی مرتب است؛ هر مقدار جعبه‌ای index عددی دارد.'],['0','1','2','3'],[['HTML','CSS','JavaScript','Git'],['HTML','CSS','JavaScript','Git']],[`// JavaScript array\nskills[0] // "HTML"`,`// JavaScript\nskills[1] // "CSS"\n\n# Python list (same index)\nskills[1] # "CSS"`,`# Python: also has dicts\nstudent = {"name": "Ali", "score": 90}\nstudent["name"] # "Ali"`,`# Python: tuples (immutable)\ncoords = (40.7, -74.0)\n# JavaScript: const with Object.freeze()`],'array'],
  [['Control Flow Chooses What Runs','جریان کنترل تعیین می‌کند چه چیزی اجرا شود'],['Conditions branch, loops repeat, and functions package reusable behavior.','شرط مسیر را انتخاب، حلقه تکرار و تابع رفتار را قابل استفادهٔ مجدد می‌کند.'],['condition','loop','function'],[['Choose one path','Repeat for each value','Name reusable behavior'],['انتخاب یک مسیر','تکرار برای هر مقدار','نام‌گذاری رفتار تکرارشونده']],[`// JavaScript\nif (score >= 50) pass();\n\n# Python\nif score >= 50:\n    pass()`,`// JavaScript\nfor (const item of items) show(item);\n\n# Python\nfor item in items:\n    show(item)`,`// JavaScript\nfunction greet(name) {\n  return \`Hi \${name}\`;\n}\n\n# Python\ndef greet(name):\n    return f"Hi {name}"`],'flow'],
  [['Final Task: Choose the Right Language','تکلیف نهایی: زبان مناسب را انتخاب کنید'],['Match each project to a language and justify its input, data, process, and output.','هر پروژه را به زبانی وصل و ورودی، داده، پردازش و خروجی را توجیه کنید.'],['web app','data analysis','game engine','database report'],[['JavaScript / TypeScript','Python','C++','SQL'],['JavaScript / TypeScript','Python','C++','SQL']],['browser + Node.js ecosystem','data libraries + readable syntax','native performance + memory control','relational queries + aggregation'],'final'],
]

const runtimeDetails = {
  en: [
    [['Translation','Before the program runs'],['Runs with','Native executable'],['Tradeoff','Fast runtime; rebuild for each platform'],['Examples','C, C++, Rust, Go']],
    [['Translation','During execution, often with JIT'],['Runs with','Interpreter or language runtime'],['Tradeoff','Fast iteration; runtime must be installed'],['Examples','Python, JavaScript, Ruby']],
    [['Translation','Source → bytecode before/during run'],['Runs with','Virtual machine such as JVM or CLR'],['Tradeoff','Portable bytecode with VM startup cost'],['Examples','Java, C#, Kotlin']],
  ],
  fa: [
    [['ترجمه','پیش از اجرای برنامه'],['اجرا با','فایل اجرایی بومی'],['تفاوت','اجرای سریع؛ ساخت جدا برای هر پلتفرم'],['نمونه‌ها','C، C++، Rust، Go']],
    [['ترجمه','هنگام اجرا، اغلب با JIT'],['اجرا با','Interpreter یا runtime زبان'],['تفاوت','توسعه سریع؛ نیازمند runtime نصب‌شده'],['نمونه‌ها','Python، JavaScript، Ruby']],
    [['ترجمه','کد منبع ← bytecode'],['اجرا با','ماشین مجازی مانند JVM یا CLR'],['تفاوت','bytecode قابل حمل با هزینهٔ شروع VM'],['نمونه‌ها','Java، C#، Kotlin']],
  ],
}

function Visual({ lesson, notes, active, fa }) {
  const choices=lesson[2], type=lesson[5]
  if(type==='memory') return <div className={`fund-memory is-${choices[active]}`}>
    <div className="fund-memory__stack"><strong>STACK / REGISTERS</strong><small>current function frame</small><div><span>{active===0?'a':'userA'}</span><code>{active===0?'10':'0xA7'}</code></div><div><span>{active===0?'b':'userB'}</span><code>{active===0?'20':'0xA7'}</code></div></div>
    <div className="fund-memory__links">{active===0?<><b>{fa?'کپی مقدار':'value copied'}</b><i>{fa?'20 ← 10':'10 → 20'}</i></>:<><b>{fa?'referenceها':'references'}</b><i>{fa?'← 0xA7':'0xA7 →'}</i><i>{fa?'← 0xA7':'0xA7 →'}</i></>}</div>
    <div className="fund-memory__heap"><strong>HEAP</strong><small>dynamic objects</small>{active===0?<span>No shared object.<br/>Each variable is independent.</span>:<div><code>address 0xA7</code><b>{'{ name: "Sara" }'}</b><em>one object, two references</em></div>}</div>
    <small className="fund-memory__caveat">Conceptual model: the engine may optimize actual RAM placement.</small>
  </div>
  if(type==='array') return <div className="fund-array"><code>skills = [</code>{notes.map((v,i)=><div className={active===i?'is-active':''} key={v}><span>{i}</span><strong>{v}</strong></div>)}<code>]</code></div>
  if(type==='pipeline') return <div className="fund-pipeline">{choices.map((v,i)=><div className={active===i?'is-active':''} key={v}><span>{i+1}</span><strong>{v}</strong>{i<2&&<i>{fa?'←':'→'}</i>}</div>)}</div>
  return <div className="fund-visual">{choices.map((v,i)=><div className={active===i?'is-active':''} key={v}><span>{String(i+1).padStart(2,'0')}</span><strong>{v}</strong><small>{notes[i]}</small></div>)}</div>
}

function Lesson({ index }) {
  const {lang}=useLang(), fa=lang==='fa', x=L[index], notes=x[3][fa?1:0]
  const [active,setActive]=useState(0), [answer,setAnswer]=useState(null)
  const answers=fa?['Hosein','Sara','undefined']:['Hosein','Sara','undefined']
  return <div className="slide fundamentals-act"><p className="kicker">{fa?'پردهٔ ۵ · مبانی زبان‌های برنامه‌نویسی':'Act V · programming language fundamentals'}</p><h1 className="slide-title">{x[0][fa?1:0]}</h1><p className="lede">{x[1][fa?1:0]}</p><div className="fund-grid interactive"><div><Visual lesson={x} notes={notes} active={active} fa={fa}/><div className="fund-tabs">{x[2].map((v,i)=><button type="button" className={active===i?'is-active':''} onClick={()=>setActive(i)} key={v}>{v}</button>)}</div></div><div className="fund-inspector"><small>{fa?'مفهوم انتخاب‌شده':'SELECTED CONCEPT'}</small><h3>{x[2][active]}</h3><p>{notes[active]}</p>{x[5]==='runtime'&&<div className="fund-runtime-details">{runtimeDetails[fa?'fa':'en'][active].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}<CodeBlock lang="js" code={x[4][active]}/></div></div>
    {index===5&&<div className="memory-activity interactive"><div><small>{fa?'فعالیت کلاسی · ابتدا حدس بزنید':'CLASS ACTIVITY · PREDICT FIRST'}</small><strong>{fa?'اگر userB.name به Sara تغییر کند، userA.name چیست؟':'If userB.name changes to “Sara”, what is userA.name?'}</strong></div><div>{answers.map((value,i)=><button type="button" className={answer===i?(i===1?'is-correct':'is-wrong'):''} onClick={()=>setAnswer(i)} key={value}>{value}</button>)}</div>{answer!==null&&<p className={answer===1?'is-correct':'is-wrong'}>{answer===1?(fa?'درست! هر دو reference به یک object در heap اشاره می‌کنند.':'Correct! Both references point to the same heap object.'):(fa?'دوباره فکر کنید: آیا object کپی شد یا فقط reference؟':'Try again: was the object copied, or only its reference?')}</p>}</div>}
    {index===9&&<div className="fund-task">{fa?'تحویل: انتخاب زبان + دلیل + مدل ورودی، داده، پردازش و خروجی.':'Deliver: language choice + reason + input, data, process, and output model.'}</div>}
  </div>
}

export const ProgrammingSlide1=()=> <Lesson index={0}/>
export const ProgrammingSlide2=()=> <Lesson index={1}/>
export const ProgrammingSlide3=()=> <Lesson index={2}/>
export const ProgrammingSlide4=()=> <Lesson index={3}/>
export const ProgrammingSlide5=()=> <Lesson index={4}/>
export const ProgrammingSlide6=()=> <Lesson index={5}/>
export const ProgrammingSlide7=()=> <Lesson index={6}/>
export const ProgrammingSlide8=()=> <Lesson index={7}/>
export const ProgrammingSlide9=()=> <Lesson index={8}/>
export const ProgrammingSlide10=()=> <Lesson index={9}/>
