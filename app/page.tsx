const services = [
  { no: "۰۱", title: "شناسایی و ارزیابی", text: "شناسایی علمی گوهرسنگ‌ها، بررسی ویژگی‌های فیزیکی و نوری و ارائه نتایج تخصصی و مستند." },
  { no: "۰۲", title: "آزمایشگاه گوهرشناسی", text: "آزمون‌های دقیق با تجهیزات تخصصی و روش‌های استاندارد برای سنگ‌های قیمتی و نیمه‌قیمتی." },
  { no: "۰۳", title: "شماره‌گذاری و مستندسازی", text: "ایجاد هویت قابل رهگیری برای گوهر و ثبت منظم اطلاعات فنی در یک ساختار حرفه‌ای." },
  { no: "۰۴", title: "پژوهش و توسعه", text: "توسعه دانش کاربردی، همکاری علمی و طراحی راهکارهای نوآورانه برای صنعت گوهرسنگ." },
];

const steps = [
  ["پذیرش", "ثبت مشخصات و کد اختصاصی نمونه"],
  ["آزمون", "بررسی تخصصی با ابزارهای گوهرشناسی"],
  ["تحلیل", "تطبیق شواهد و داده‌های به‌دست‌آمده"],
  ["گزارش", "ارائه نتیجه مستند و قابل رهگیری"],
];

export default function Home() {
  return (
    <main>
      <header className="nav" dir="rtl">
        <a className="brand" href="#top" aria-label="صفحه نخست گروه گوهر ایرانیان"><img src="/igia-wordmark-transparent.png" alt="IGIA Group" /></a>
        <nav aria-label="منوی اصلی">
          <a href="#about">درباره ما</a><a href="#services">خدمات</a><a href="#lab">آزمایشگاه</a><a href="#innovation">نوآوری</a>
          <a className="navCta" href="#contact">ارتباط با ما <span>↙</span></a>
        </nav>
      </header>

      <section className="hero" id="top" dir="rtl">
        <div className="heroNoise" aria-hidden="true" />
        <div className="heroCopy">
          <p className="eyebrow"><span /> دانش، دقت، اصالت</p>
          <h1>دانشِ گوهر.<br/><em>درخششِ آینده.</em></h1>
          <p className="lead">گروه توسعه و پیشبرد دانش و صنعت گوهر ایرانیان، پیوندی میان تجربه اصیل گوهرشناسی، پژوهش علمی و فناوری‌های نوین.</p>
          <div className="heroActions"><a className="button primary" href="#services">کشف توانمندی‌ها <b>←</b></a><a className="textLink" href="#about">آشنایی با مجموعه</a></div>
        </div>
        <div className="heroVisual" role="img" aria-label="مجموعه‌ای از گوهرهای خام و تراش‌خورده">
          <div className="orbit one" /><div className="orbit two" />
          <div className="seal"><small>SCIENCE</small><strong>IGIA</strong><span>GEMOLOGY</span></div>
          <p className="verticalNote">GEMOLOGICAL INNOVATION · IRAN</p>
        </div>
        <a className="scroll" href="#about"><span>ادامه</span><i>↓</i></a>
      </section>

      <section className="manifesto wrap" id="about" dir="rtl">
        <p className="sectionTag">/ درباره گروه</p>
        <div className="manifestoGrid">
          <h2>جایی که دانش،<br/>به <em>اعتماد</em> تبدیل می‌شود.</h2>
          <div className="manifestoCopy"><p>در صنعتی ریشه‌دار و سنتی، ما مسیر متفاوتی را انتخاب کرده‌ایم؛ مسیری متکی بر علم، پژوهش و فناوری. مأموریت ما توسعه استانداردهای حرفه‌ای و ساختن آینده‌ای شفاف‌تر برای صنعت گوهرسنگ ایران است.</p><blockquote>«هر گوهر، داستانی علمی برای کشف شدن دارد.»</blockquote></div>
        </div>
        <div className="credentials">
          <article><span>امین</span><h3>آزمایشگاه گوهرشناسی</h3><p>فعالیت تخصصی در چارچوب الزامات و استانداردهای حرفه‌ای</p></article>
          <article><span>علمی</span><h3>پژوهش و توسعه</h3><p>تبدیل دانش روز به راهکارهای کاربردی برای صنعت</p></article>
          <article><span>فناور</span><h3>داده و هوش مصنوعی</h3><p>استفاده از فناوری برای افزایش دقت، سرعت و قابلیت رهگیری</p></article>
        </div>
      </section>

      <section className="services" id="services" dir="rtl"><div className="wrap">
        <div className="sectionHead"><div><p className="sectionTag light">/ حوزه‌های فعالیت</p><h2>از آزمایشگاه<br/>تا مرزهای نوآوری</h2></div><p>زنجیره‌ای از خدمات تخصصی برای شناخت، اعتبارسنجی و توسعه دانش گوهرسنگ.</p></div>
        <div className="serviceList">{services.map((item) => <article key={item.no}><span>{item.no}</span><h3>{item.title}</h3><p>{item.text}</p><b>↙</b></article>)}</div>
      </div></section>

      <section className="lab wrap" id="lab" dir="rtl">
        <div className="labImage"><span>دقت در مقیاس میکروسکوپی</span></div>
        <div className="labCopy"><p className="sectionTag">/ آزمایشگاه تخصصی</p><h2>آنچه چشم نمی‌بیند،<br/><em>علم آشکار می‌کند.</em></h2><p>ارزش واقعی یک گوهر تنها در درخشش آن نیست؛ در شناخت دقیق هویت، ساختار و ویژگی‌های آن است. فرآیندهای آزمایشگاهی IGIA برای رسیدن به نتیجه‌ای روشن، منظم و قابل اتکا طراحی شده‌اند.</p><ul><li>بررسی‌های غیرمخرب و تخصصی</li><li>ثبت و مستندسازی مرحله‌به‌مرحله</li><li>رویکرد مبتنی بر شواهد و داده</li></ul></div>
      </section>

      <section className="process" dir="rtl"><div className="wrap">
        <p className="sectionTag light">/ مسیر ارزیابی</p><div className="processTitle"><h2>چهار گام تا شناخت دقیق</h2><p>فرآیندی روشن، نظام‌مند و قابل پیگیری از لحظه پذیرش تا ارائه نتیجه.</p></div>
        <div className="steps">{steps.map((step, i) => <article key={step[0]}><b>{String(i + 1).padStart(2,"0")}</b><i/><h3>{step[0]}</h3><p>{step[1]}</p></article>)}</div>
      </div></section>

      <section className="innovation wrap" id="innovation" dir="rtl">
        <div className="innovationMark" aria-hidden="true">AI</div>
        <div className="innovationCopy"><p className="sectionTag">/ فناوری و آینده</p><h2>اصالت دیروز،<br/><em>فناوری فردا.</em></h2><p>ما از ابزارهای دیجیتال، تحلیل داده و ظرفیت‌های هوش مصنوعی برای تکمیل قضاوت کارشناسی استفاده می‌کنیم؛ نه به‌عنوان جایگزین متخصص، بلکه به‌عنوان ابزاری برای دقت بیشتر، مستندسازی بهتر و تصمیم‌گیری هوشمندانه‌تر.</p></div>
        <div className="innovationCards"><article><span>01</span><h3>ردیابی هوشمند</h3><p>ساختار منظم داده برای هر نمونه و هر مرحله از بررسی</p></article><article><span>02</span><h3>تحلیل داده</h3><p>استخراج الگو و بینش از اطلاعات آزمایشگاهی و پژوهشی</p></article><article><span>03</span><h3>پژوهش آینده‌نگر</h3><p>توسعه روش‌ها و کاربردهای تازه در اکوسیستم گوهرسنگ</p></article></div>
      </section>

      <section className="contact" id="contact" dir="rtl">
        <div className="contactTop wrap"><div><p className="sectionTag light">/ آغاز یک گفت‌وگوی ارزشمند</p><h2>برای شناخت یک گوهر،<br/><em>از سؤال درست شروع کنیم.</em></h2></div><a className="roundButton" href="mailto:info@igia-group.ir" aria-label="ارسال ایمیل">↙</a></div>
        <div className="contactGrid wrap"><div><h3>نشانی آزمایشگاه و دفتر</h3><address>تهران، سازمان برنامه جنوبی، خیابان نوزدهم شرقی، بلوار شقایق جنوبی، پلاک ۱۴، طبقه ۲، واحد ۶</address><p>کدپستی: ۱۴۸۴۹۴۴۳۶۶</p></div><div><h3>ارتباط</h3><a href="mailto:info@igia-group.ir">info@igia-group.ir</a><p className="placeholder">شماره تماس پس از دریافت اطلاعات افزوده می‌شود.</p></div><div className="footerLogo"><img src="/igia-logo-vertical-transparent.png" alt="لوگوی گروه گوهر ایرانیان" /></div></div>
        <footer className="wrap"><span>© ۲۰۲۶ IGIA GROUP</span><span>توسعه و پیشبرد دانش و صنعت گوهر ایرانیان</span><a href="#top">بازگشت به بالا ↑</a></footer>
      </section>
    </main>
  );
}
