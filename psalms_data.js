  /* PSALM DATA STORAGE 
     As you add more, keep following the { label, title, text, ref, insight } pattern.
  */
  const psalmData = [
   
   /* --- INTRO --- */
{ label: "Introduction",
      title: "The Prayer Book of God's People",
	  image: "lyre.png",
      text: `
        <p>The Psalms are the prayer book of <span class="tooltip">God&#8217;s people<span class="tooltiptext">In the Old Testament, the nation of Israel &#8212; chosen, called, and covenanted by God. In the New Testament, all who are united to Christ by faith and Baptism, grafted into the same covenant promises. The Psalms were written by and for Israel and inherited by the Church as its own prayer book.</span></span> &#8212; an anthology of <span class="tooltip">hymns<span class="tooltiptext">Songs of direct praise to God, celebrating who He is and what He has done. Hymns are a distinct genre within the Psalter, often structured around a call to praise, the reasons for that praise, and a renewed call. Examples: Psalms 8, 19, 100, 103, 145&#8211;150.</span></span>, <span class="tooltip">laments<span class="tooltiptext">A direct, urgent cry to God in suffering &#8212; the most common genre in the Psalter. Lament is not faithlessness; it is the prayer of a person who believes God hears and is capable of acting.</span></span>, and songs of praise spanning many authors and centuries, gathered into the <span class="tooltip">Old Testament<span class="tooltiptext">The 39 books of Israel&#8217;s scripture, which Christians received as the first part of the Bible &#8212; preparatory to and fulfilled in Christ. Also called the Hebrew Bible in academic contexts. Organized in Hebrew into three sections: Torah (Law), Nevi&#8217;im (Prophets), and Ketuvim (Writings). The Psalms belong to the Ketuvim.</span></span> as the Psalter. Their Hebrew title, <span class="tooltip">Tehillim<span class="tooltiptext"><em>teh-hil-EEM</em><br><span style="font-size:1.4em;">תְּהִלִּים</span> &#8212; Hebrew plural of tehillah (praise, song of praise), from the root halal, &#8220;to praise.&#8221; The singular tehillah appears as the title of Psalm 145 &#8212; the only psalm whose superscription uses this word.</span></span>, means &#8220;Praises&#8221; &#8212; though lament dominates much of the interior, the collection ends in pure <span class="tooltip">doxology<span class="tooltiptext"><em>dok-SOL-uh-jee</em><br>An expression of praise directed to God. Each of the Psalter&#8217;s five books closes with one, and the final five psalms (146&#8211;150) are pure doxology from beginning to end &#8212; each opening and closing with &#8220;Hallelujah&#8221; (Praise the LORD).</span></span>, and the title reflects that ending.</p>
        <p style="margin: 5px 0 0;">Known in English as the <strong>Psalms</strong> and in formal worship as the <strong>Psalter</strong> &#8212; both names refer to the same book. Lutheran, Catholic, and Anglican traditions favor <em>Psalter</em> in their <span class="tooltip">liturgy<span class="tooltiptext"><em>LIT-ur-jee</em><br>The ordered, formal pattern of public Christian worship &#8212; the prayers, Scripture readings, creeds, hymns, and sacraments that structure corporate gatherings of the Church.</span></span>.</p>
		`,
      ref: "Selah Amen",
      insight: `<div class="intro-sections">
<button id="accordion-demo-btn" style="font-family:Courier New,monospace;font-size:13px;background:none;border:none;padding:0;cursor:pointer;margin-bottom:8px;" title="Click to see how the sections work" onclick="var d=document.getElementById('accordion-demo');if(d.style.display==='none'){d.style.display='block';}else{d.style.display='none';}">[?]</button>
<div id="accordion-demo" style="display:none; margin-top:6px; margin-bottom:8px;">
<details class="group-accordion">
<summary>This is what a heading looks like &#8212; click to open</summary>
<details class="study-section">
<summary>This is what an expandable subject looks like</summary>
<p style="margin:6px 0 0; font-size:12px;">This is what the content inside a subject looks like. Every heading in this panel works the same way.</p>
</details>
</details>
</div>
<hr style="border:none; border-top:1px solid #d0d0d0; margin:10px 0 8px;">
<details class="group-accordion">
<summary>Introduction</summary>
<details class="study-section">
<summary>How to Use These Pages</summary>
<p><strong>Tooltips</strong> &#8212; Terms with a dotted underline reveal a definition when hovered or tapped. Try it: <span class="tooltip">this term<span class="tooltiptext">This is a tooltip &#8212; a short definition or explanation that appears when you hover or tap a dotted-underline word. Hebrew and Greek words include the original text, transliteration, and meaning.</span></span>. Tooltips appear throughout the study on key terms, Hebrew words, and concepts.</p>
<p><strong>Scripture references</strong> &#8212; Inline citations mark the specific passage a claim depends on. For example: the Psalms are the prayer book of God&#8217;s people. <sub>Psalm 72:20; Luke 20:42</sub> &#8212; These are not decorative. Look them up.</p>
<p><strong>Translation switcher</strong> &#8212; On verse study pages, a switcher lets you view the psalm text in ESV, KJV, NASB, or NIV. Comparing translations is one of the simplest ways to see where a word or phrase carries interpretive weight.</p>
<p><strong>Reading mode</strong> &#8212; A toggle button on verse study pages switches the display to a warm parchment background with larger serif text and wider line spacing &#8212; designed for extended reading sessions. Your preference is saved and restored on your next visit.</p>
<p><strong>Fulfillment headings</strong> &#8212; Within each verse&#8217;s Fulfillment section, the opening paragraphs are left untitled &#8212; they lay out the reader&#8217;s own condition apart from Christ, and the historical setting the psalm first spoke into. A heading appears only when the section reaches its Christological turn: the specific moment where Christ concretely fulfills what the verse describes. Not every paragraph gets a title; only that turn does.</p>
<p><strong>Footnotes</strong> &#8212; Numbered markers in the text link to source citations in the References section below. The &#x21A9; arrow links back. Try it: <span id="howto-cite-1" class="cite-anchor">the Psalms have been central to Christian worship since the earliest Church.<sup><a href="#howto-ref-1">[1]</a></sup></span> The citation is in the References section below &#8212; click <sup>[1]</sup> to jump there, then &#x21A9; to return here.</p>
<p><strong>Illustrations</strong> &#8212; Images appear throughout to make events, themes, and contexts from Scripture concrete. Each image is labeled and accompanied by explanatory text connecting it to the passage or concept being studied.</p>
<p><strong>Find a psalm for...</strong> &#8212; A dropdown on this page lets you search by condition &#8212; grief, fear, guilt, and others &#8212; rather than by psalm number. Selecting one lists every psalm that addresses it; choosing a result also opens that psalm&#8217;s Prayer section, a short prayer in plain words drawing on the same psalm.</p>
</details>
<details class="study-section">
<summary>About This Study</summary>
<p>
These pages are a verse-by-verse <span class="tooltip">exegetical<span class="tooltiptext"><em>ek-suh-JET-ih-kul</em> (exegesis: <em>ek-suh-JEE-sis</em>)<br>From exegesis &#8212; drawing the meaning out of the text itself through careful analysis of the original language, grammar, and historical context. The opposite of reading a meaning into the text that is not already there.</span></span> study of the Psalms. Each verse is examined word by word: Hebrew text with <span class="tooltip">transliteration<span class="tooltiptext"><em>trans-lit-er-AY-shun</em><br>Rendering a word&#8217;s sounds into the letters of another alphabet &#8212; not a translation of what it means, but a representation of how it sounds. For example, the Hebrew <span class="hebrew-text" dir="rtl">שָׁלוֹם</span> becomes <em>shalom</em> in English letters.</span></span> and grammatical analysis, <span class="tooltip">covenantal and theological context<span class="tooltiptext"><strong>Covenantal context</strong> &#8212; where the verse fits within God&#8217;s unfolding promises: the covenants with Adam, Abraham, Moses, and David, and their fulfillment in Christ.<br><br><strong>Theological context</strong> &#8212; what doctrinal category the verse speaks to: Law or Gospel, the nature of prayer, justification, or the character of God.</span></span>, parallel passages from across Scripture, and major English translations available to view and compare. The goal is precision &#8212; to know exactly what is written, what it means, and why it matters.
</p>
<p>
This study reads the Psalms from a <span class="tooltip">confessional<span class="tooltiptext">Subscribing to specific historic statements of faith &#8212; creeds, catechisms, and confessions &#8212; as authoritative summaries of what Scripture teaches. A confessional church is bound to those documents, not merely broadly Christian in a general sense.</span></span> <span class="tooltip">Lutheran<span class="tooltiptext">A tradition of Christian theology rooted in the 16th-century Reformation work of Martin Luther. Core commitments: Scripture alone as the supreme authority (<em>Sola Scriptura</em> &#8212; SOH-lah SKRIP-tyoo-rah), justification by grace through faith alone (<em>Sola Gratia</em> &#8212; SOH-lah GRAH-tee-ah; <em>Sola Fide</em> &#8212; SOH-lah FEE-day), and the means of grace &#8212; Word and Sacraments &#8212; as the channels through which God delivers forgiveness and life.</span></span> (<span class="tooltip">LCMS<span class="tooltiptext">The Lutheran Church&#8212;Missouri Synod. A confessional Lutheran denomination in the United States that affirms biblical inerrancy (that Scripture in its original manuscripts contains no errors) and subscribes to the Lutheran confessional documents, including the Augsburg Confession, Luther&#8217;s Small and Large Catechisms, and the Formula of Concord.</span></span>) perspective &#8212; the tradition that reads them the way Christ read them: as written about Him from the beginning. It reads every passage through the <span class="tooltip">Law and Gospel<span class="tooltiptext">The central distinction in Lutheran theology. The Law is everything Scripture says about what God demands &#8212; it reveals sin, condemns, and shows what is owed but cannot be paid. The Gospel is everything Scripture says about what God gives &#8212; the promise of forgiveness, life, and salvation in Christ, received by faith alone. Every biblical text functions as one or the other.</span></span> distinction: never reading God&#8217;s commands as promises, or His promises as commands.
</p>
<p>
Where the Psalms describe what David himself never experienced, those words speak of Christ. David was not crucified. The <span class="tooltip">Holy Spirit<span class="tooltiptext">The third person of the Trinity and the divine author of Scripture. The biblical writers wrote in their own voice and style, but the Holy Spirit carried them — the words are theirs, the meaning and content are God&#8217;s. <small>2 Peter 1:21</small></span></span> wrote through David about Christ &#8212; pierced hands and feet, bones disjointed, garments divided, a reign without end. The Psalms are <span class="tooltip">prophetic Scripture<span class="tooltiptext">Scripture that speaks of future events &#8212; not prediction in a fortune-telling sense, but God declaring what He will do before He does it. The Psalms are prophetic in that the Holy Spirit placed words in David&#8217;s mouth describing Christ&#8217;s life, death, and resurrection centuries before they occurred.</span></span>, written by the Spirit who knew what was coming. <span class="cite-anchor" id="cite-intro-2">David held the office of king, but the <span class="tooltip">covenant<span class="tooltiptext">God&#8217;s binding promise to His people, established on His initiative. The biblical covenants &#8212; with Adam, Noah, Abraham, Moses, and David &#8212; each carry the same central promise forward: God will be their God, they will be His people, and He will send One to restore what sin destroyed. The New Covenant in Christ fulfills them all.</span></span> always pointed beyond him to the King whom his throne foreshadowed.<sup class="ref"><a href="#ref-intro-2">[2]</a></sup></span> These were never David&#8217;s words about himself; they were always Christ&#8217;s, given to David to carry. <span class="cite-anchor" id="cite-intro-3">Christ himself confirmed it &#8212; he told his disciples that the Psalms speak of him.<sup class="ref"><a href="#ref-intro-3">[3]</a></sup></span>
</p>
<p>
The Law and Gospel distinction asks of every text whether it exposes sin &#8212; the righteousness that cannot be met &#8212; or announces the forgiveness and life God gives in Christ. It fits because the Psalms themselves move this way: from confession to absolution, from lament to deliverance, from what is condemned to what is forgiven. The two cannot be mixed: softening the Law hides sin; turning the Gospel into a demand buries grace.
</p>
<p>
Psalm 6 moves through every arc. The Law is present from the first line without softening: &#8220;O LORD, rebuke me not in your anger&#8221; &#8212; sin exposed, judgment real, nothing offered in the psalmist&#8217;s defense. The confession comes without any claim: &#8220;Be gracious to me&#8221; &#8212; an appeal to God&#8217;s character alone. Seven verses of lament pass without resolution. Then absolution arrives as announcement, not reward: &#8220;The LORD has heard my plea; the LORD accepts my prayer.&#8221; The anger of verse 1 is not explained away &#8212; it is answered. God&#8217;s hearing of his plea was not earned &#8212; David brought no merit, only need. The Gospel answers in verse 4: God&#8217;s own grace &#8212; His steadfast love, given, not earned. What David confesses in verse 1, God forgives in verse 4.
</p>
</details>
</details>
<details class="group-accordion">
<summary>Theology</summary>
<details class="study-section">
<summary>Scripture and Layers of Meaning</summary>
<p>
The Psalter often contains layers of meaning that aren&#8217;t fully realized until later revelations by other <span class="tooltip">inspired prophets<span class="tooltiptext">Biblical authors who came after David and received further revelation from the Holy Spirit &#8212; later Old Testament prophets and the New Testament apostles &#8212; who showed how earlier Scripture, including the Psalms, pointed toward Christ. Peter&#8217;s Pentecost sermon on Psalm 16 (Acts 2:25&#8211;31) is one example.</span></span>. <span class="cite-anchor" id="cite-intro-4">The psalms are not merely the personal prayers of their human authors &#8212; they are the living Word of God, breathed out by the Holy Spirit and enduring across every generation.<sup class="ref"><a href="#ref-intro-4">[4]</a></sup></span>
</p>
<hr>
<p>The Psalter operates on at least three levels of meaning simultaneously.</p>
<p><strong>The Historical Layer</strong> &#8212; Each psalm arose from a specific moment in history. <span class="cite-anchor" id="cite-intro-5">David wrote Psalm 3 while fleeing Absalom. Psalm 137 was written in Babylonian captivity.<sup class="ref"><a href="#ref-intro-5">[5]</a></sup></span> These are real prayers from real people in real circumstances. This layer is the foundation and should not be bypassed in favor of abstract meaning.</p>
<p><strong>The Typological Layer</strong> &#8212; The Psalms are <span class="tooltip">prophetic texts<span class="tooltiptext">Texts in which the Holy Spirit, working through a human author, embedded meaning that points beyond the author's own time and experience — often toward events or persons the author could not fully see.</span></span>. <span class="cite-anchor" id="cite-intro-6">The Holy Spirit, as the true author behind the human author, often intended more than the human author himself understood.<sup class="ref"><a href="#ref-intro-6">[6]</a></sup></span> The evidence is the gap between what was written and what the human author ever lived through. They are writing about a life that is not their own. David described suffering in Psalm 22 &#8212; <em>&#8220;They have pierced my hands and my feet&#8221;</em> &#8212; yet David was never crucified. David wrote words that described a death he never died. The text does not fit the writer. That gap is not an accident. It is the Holy Spirit writing through David about a suffering that was not David&#8217;s to bear. The typological layer is simply this: recognizing that the words are bigger than their human author.</p>
<hr>
<p><small><em>Illustration &#8212; Mortal Author, Enduring Word</em></small></p>
<div class="image-text-row" style="display: flex; gap: 1.5em; align-items: flex-start; margin-top: 0.75em;">
  <img src="pics/Caravaggio_—_The_Martyrdom_of_Saint_Matthew.jpg" alt="The Martyrdom of Saint Matthew &#8212; Caravaggio" height="500" width="auto" class="painting-large" style="border: 1px solid #888888; flex-shrink: 0;" />
  <div>
    <p>Caravaggio, <em>The Martyrdom of Saint Matthew</em>, 1599&#8211;1600.<br><br>An executioner strikes Matthew down as an angel descends with a palm frond &#8212; the symbol of martyrdom. Matthew reaches upward even in death. The Word he proclaimed and recorded outlasted the sword raised against him.</p>
    <p>Matthew lived and died in a specific moment in history. So did David. So did Moses, Asaph, and every other biblical author. Each one was a mortal person bound to their own time, circumstance, and language &#8212; yet the Holy Spirit worked through all of them, across centuries and vastly different conditions, to breathe out one living Word. The sword in this painting silenced Matthew the man. It could not silence what the Spirit had spoken through him. That is what it means for Scripture to be God-breathed &#8212; not that the authors floated above their humanity, but that the Holy Spirit moved through their humanity, and what He produced through them endures when they are gone.</p>
  </div>
</div>
<hr>
<p><strong>The Christological Layer</strong> &#8212; Christ is what the Holy Spirit&#8217;s words in the first two layers point to: His death, His burial, His resurrection, His eternal reign. At <span class="tooltip">Pentecost<span class="tooltiptext">The Jewish harvest festival (Feast of Weeks), celebrated fifty days after Passover. On this day (Acts 2), the Holy Spirit descended on the apostles in Jerusalem, empowering them to preach the gospel publicly for the first time. Peter&#8217;s sermon that day is recorded in Acts 2:14&#8211;41.</span></span>, Peter preaches from Psalm 16: <em>&#8220;You will not abandon my soul to Hades.&#8221;</em> His argument is simple &#8212; David died, was buried, and his own soul did rest in Hades. The psalm cannot be describing David. <span class="cite-anchor" id="cite-intro-7">It is describing the resurrection of Christ.<sup class="ref"><a href="#ref-intro-7">[7]</a></sup></span> <span class="cite-anchor" id="cite-intro-8">Jesus Himself quotes Psalm 22 from the cross, fulfilling in His own body the suffering David wrote of but never experienced.<sup class="ref"><a href="#ref-intro-8">[8]</a></sup></span> The Christological layer is simply this: the One these words were written about has now spoken them Himself. The third layer does not replace the first two; it completes them.</p>
<p>Christ Himself demonstrated reading the Psalms through all three layers. Luke 24:44&#8211;45 records Him enabling His disciples to understand that the Law, the Prophets, and the Psalms were written about Him. The three-layer reading did not begin with the Church &#8212; Christ taught it, and the apostles received it. Reading the Psalter this way is <span class="tooltip">exegesis<span class="tooltiptext"><em>ek-suh-JEE-sis</em><br>Drawing the meaning out of the text itself through careful analysis of the original language, grammar, and historical context &#8212; the opposite of eisegesis.</span></span>, not <span class="tooltip">eisegesis<span class="tooltiptext"><em>eye-suh-JEE-sis</em><br>Reading a meaning into the text from outside &#8212; importing an interpretation the text itself does not support, rather than drawing out what the text actually says. The opposite of exegesis.</span></span> &#8212; it is reading the Psalms the way Christ taught His disciples to read them.</p>
</details>
<details class="study-section">
<summary>Why a Lutheran Reading?</summary>
<p>
The <span class="tooltip">Christological<span class="tooltiptext">Relating to Christ or pointing toward him. A Christological reading treats a passage as speaking of Christ&#8217;s person, work, or offices &#8212; whether or not the human author understood it that way. In the Psalms, passages are Christological when the Holy Spirit wrote through David about what only Christ would experience: crucifixion, resurrection, an eternal reign.</span></span> reading of the Psalms is not unique to the confessional Lutheran tradition &#8212; Orthodox, Catholic, and many evangelical readers also read certain psalms as speaking of Christ. The distinction is not that certain psalms speak of Christ &#8212; but <em>what</em> determines which ones do, and <em>how</em>. That authority is Scripture alone &#8212; no council, tradition, or theological grid alongside it. This includes the confessional Lutheran tradition&#8217;s own documents, gathered in the <span class="tooltip">Book of Concord<span class="tooltiptext">The official 1580 collection of Lutheran confessional documents, including the Augsburg Confession (1530), Luther&#8217;s Small and Large Catechisms, and the Formula of Concord. Confessional Lutheran church bodies such as the LCMS formally subscribe to this collection as an accurate summary of what Scripture teaches.</span></span> (1580): they confess what Scripture itself already teaches, rather than adding to its authority. They don&#8217;t decide in advance which layer a given psalm belongs to &#8212; that still takes exegetical work on each passage &#8212; but any conclusion reached is checked against <span class="tooltip">core confessional doctrine<span class="tooltiptext">The specific doctrinal commitments the Book of Concord confesses &#8212; justification by faith alone, the Law and Gospel distinction, and Scripture&#8217;s own testimony that it speaks of Christ throughout. These don&#8217;t pre-decide what any single psalm means, but a reading that contradicted them would be rejected as unconfessional.</span></span>, and pastors are held to it by <span class="tooltip">formal subscription<span class="tooltiptext">The vow a pastor or congregation takes, upon ordination or upon joining a confessional church body such as the LCMS, to teach in agreement with the Book of Concord because it is drawn from Scripture. Synodical oversight &#8212; doctrinal review, ordination examinations &#8212; can identify and correct teaching that departs from it.</span></span>. This is not merely a confessional position &#8212; it is the method Christ Himself used: He interpreted the Psalms to His disciples as written about Himself, from the text alone &#8212; not from what centuries of commentary had built up around it.</p>
<p>
A <span class="tooltip">Reformed<span class="tooltiptext">The Protestant theological tradition shaped by John Calvin and Huldrych Zwingli in the 16th century. Emphasizes God&#8217;s sovereignty, covenant theology, and election. Also called Calvinist. Major denominations include Presbyterian, Dutch Reformed, and many Baptist and evangelical churches.</span></span> reader shares the <span class="tooltip">grammatical-historical method<span class="tooltiptext">Reading a text according to what the words meant in their original language and historical context &#8212; asking what the author said, to whom, and what it would have meant to the original audience. The standard interpretive method in Protestant biblical scholarship.</span></span> but organizes Scripture under <span class="tooltip">covenant categories<span class="tooltiptext">The two-covenant framework at the center of Reformed theology.<br><br>The <strong>Covenant of Works</strong>: God&#8217;s arrangement with Adam &#8212; perfect obedience earns life; failure earns death.<br>The <strong>Covenant of Grace</strong>: God&#8217;s arrangement after the fall &#8212; salvation through Christ, received by faith.<br><br>Reformed theology organizes all of Scripture under these two headings.</span></span> rather than Law and Gospel &#8212; a framework that collapses what God requires and what God freely gives in Christ into a <span class="tooltip">single covenant arrangement<span class="tooltiptext">The Covenant of Works and Covenant of Grace treated as two successive stages of one overarching plan &#8212; humanity moves from one covenant to the next as redemptive history unfolds &#8212; rather than as two realities operating at the same time. This is the specific contrast with Lutheran Law and Gospel, which are not sequential stages but two words God speaks to the same person simultaneously.</span></span>. In the Psalms, guilt becomes covenant failure within an arrangement God always planned to resolve, rather than real condemnation with no escape. Forgiveness becomes the activation of the Covenant of Grace rather than rescue from a judgment only Christ can satisfy. <span class="cite-anchor" id="cite-intro-9">The Psalms&#8217; movement from guilt to forgiveness no longer requires the rescue that only Christ can give &#8212; it requires only that God activate the next phase of his plan.<sup class="ref"><a href="#ref-intro-9">[9]</a></sup></span><br><small><em>Includes: Presbyterian (PCA, OPC), Dutch Reformed (RCA, CRC), Reformed Baptist</em></small>
</p>
<p>
An <span class="tooltip">Eastern Orthodox<span class="tooltiptext">The family of ancient Eastern churches in communion with the Ecumenical Patriarch of Constantinople. Orthodox theology holds Scripture and Holy Tradition &#8212; the writings of the Church Fathers and the decrees of the Ecumenical Councils &#8212; as a unified whole. Biblical interpretation is governed by Patristic consensus, and the Septuagint (Greek Old Testament) is the authoritative Old Testament text. The Christological reading of the Psalms is native to Orthodox tradition; it is governed by the Church Fathers and Councils rather than by the Lutheran confessional documents.</span></span> reading shares the Christological commitment but places Patristic consensus &#8212; the <span class="tooltip">Church Fathers and Ecumenical Councils<span class="tooltiptext"><strong>Church Fathers:</strong> Early Christian theologians and writers (roughly 1st&#8211;8th century) whose works are considered authoritative guides to interpreting Scripture. Key Fathers include Origen, John Chrysostom, Augustine, Athanasius, and John of Damascus.<br><br><strong>Ecumenical Councils:</strong> Official gatherings of bishops from across the universal Church to settle matters of doctrine. The Eastern Orthodox Church recognizes seven such councils (Nicaea I through Nicaea II, 325&#8211;787 AD) as definitively authoritative.</span></span> &#8212; as the authority governing interpretation, rather than the text alone. Where the Fathers read a psalm one way, that reading carries binding authority &#8212; the text does not stand as its own interpreter. <span class="tooltip">Patristic consensus<span class="tooltiptext">From the Latin <em>pater</em>, &#8220;father&#8221; &#8212; general agreement among the Church Fathers on a doctrinal or interpretive question. In Orthodox theology, this agreement carries binding authority for how Scripture is read, distinct from any single Father&#8217;s private opinion.</span></span> governs all three layers: what a psalm means historically, what it points to typologically, and whether its Christological reading stands. <span class="cite-anchor" id="cite-intro-10">A reading the fathers did not establish, a claim the councils did not settle &#8212; neither carries weight, even if the text itself demands them.<sup class="ref"><a href="#ref-intro-10">[10]</a></sup></span><br><small><em>Includes: Greek Orthodox, Russian Orthodox, Antiochian Orthodox, Orthodox Church in America (OCA)</em></small>
</p>
<p>
An <span class="tooltip">Evangelical<span class="tooltiptext">A broadly Protestant tradition emphasizing the authority of Scripture, personal conversion, the centrality of the cross, and active faith. Major streams include Baptist, nondenominational, Pentecostal, and Wesleyan churches.</span></span> reader affirms Scripture&#8217;s authority and uses the grammatical-historical method, but without <span class="tooltip">settled confessional standards drawn from Scripture<span class="tooltiptext">A set of authoritative doctrinal standards &#8212; creeds, catechisms, or confessions &#8212; that a denomination is formally bound to because they are drawn from Scripture, not placed alongside it as a co-authority. For Lutherans this is the Book of Concord (1580); for Presbyterians the Westminster Standards. Without such standards, no core doctrine binds different interpreters&#8217; conclusions together, and no body holds anyone accountable to a shared standard.</span></span>, there is no core doctrine binding one interpreter&#8217;s conclusions to another&#8217;s, and no formal subscription holding either accountable to a shared standard. <span class="cite-anchor" id="cite-intro-11">The same psalm can be read as <span class="tooltip">devotional literature<span class="tooltiptext">Writing or Scripture read primarily for personal piety, emotional engagement, and encouragement in prayer &#8212; rather than careful exegesis of what a text historically and doctrinally means. Reading the Psalms as devotional literature applies them directly to the individual&#8217;s feelings and relationship with God, often bypassing the historical, typological, and doctrinal layers.</span></span> addressed to the individual believer by one interpreter, and as a royal, prophetic text requiring careful typological reasoning by another &#8212; with nothing requiring the two to agree.<sup class="ref"><a href="#ref-intro-11">[11]</a></sup></span><br><small><em>Includes: Southern Baptist Convention, nondenominational, Assemblies of God, Wesleyan</em></small>
</p>
<p>
<span class="cite-anchor" id="cite-intro-12">A Jewish reading engages the historical and literary layers carefully but without recognizing <span class="tooltip">Christological fulfillment<span class="tooltiptext">The completion of what the Old Testament text pointed toward, realized in the person and work of Jesus Christ. Prophecies, types, and patterns in the Hebrew Scriptures find their intended referent in Christ &#8212; not by reading a foreign meaning into the text, but by recognizing what the Holy Spirit embedded there from the beginning.</span></span>, treats David&#8217;s descriptions of suffering he never endured as hyperbole, <span class="tooltip">corporate lament<span class="tooltiptext">A psalm or prayer spoken in the collective voice &#8212; a representative &#8220;I&#8221; praying on behalf of Israel as a whole rather than an individual. In Jewish interpretation, the suffering speaker of psalms like Psalm 22 often represents the nation in distress &#8212; in exile or persecution &#8212; rather than David personally.</span></span>, or <span class="tooltip">liturgical convention<span class="tooltiptext">A standardized prayer form in which expressions of distress, petition, or praise follow established patterns &#8212; not necessarily describing the speaker&#8217;s literal circumstances. Some Jewish interpreters read extreme suffering language in the Psalms as belonging to the grammar of lament prayer rather than as biographical description.</span></span> rather than prophecy pointing beyond him.<sup class="ref"><a href="#ref-intro-12">[12]</a></sup></span><br><small><em>Includes: Orthodox, Conservative, and Reform Judaism</em></small>
</p>
<p>
A Roman Catholic reading places the <span class="tooltip">Church&#8217;s Tradition<span class="tooltiptext">In Roman Catholic theology, Sacred Tradition is the transmission of the word of God entrusted to the apostles and passed on through the Church. It is held as a co-equal source of divine revelation alongside Scripture &#8212; both flowing from the same divine wellspring. This differs from the Reformation position of <em>Sola Scriptura</em>, which holds Scripture alone as the supreme and final authority.</span></span> as a co-authority alongside Scripture, which means the <span class="tooltip">Magisterium&#8217;s<span class="tooltiptext">The official teaching authority of the Roman Catholic Church, held by the Pope and bishops in communion with him. Catholic doctrine holds that the Magisterium has authority to interpret both Scripture and Tradition.</span></span> interpretation has authority to qualify or override the plain meaning of the text. <span class="cite-anchor" id="cite-intro-13">That authority reaches all three layers: the Magisterium governs how a psalm is read historically, what it typologically points to, and whether its Christological meaning stands &#8212; the text does not speak on its own authority.<sup class="ref"><a href="#ref-intro-13">[13]</a></sup></span><br><small><em>Includes: Roman Catholic Church (all rites)</em></small>
</p>
<p>
A <span class="tooltip">historical-critical<span class="tooltiptext">A method of biblical scholarship that reads Scripture using the same tools applied to any ancient document &#8212; source analysis, form criticism, redaction history, and comparative religion. It asks what the text meant to its original human author and audience, setting aside questions of divine authorship and canonical unity as outside its scope.</span></span> reading treats the Psalms as ancient Israelite religious literature &#8212; the product of Israel&#8217;s history, composed by human authors writing from within their political and religious circumstances. David&#8217;s authorship is treated as legendary or editorial, and miracles, divine speech, and prophetic foreknowledge are treated as literary conventions or theological additions rather than historical events. The method rules out divine authorship before reading begins. That ruling collapses all three layers at once: the historical layer is reconstructed through comparative <span class="tooltip">ancient Near Eastern<span class="tooltiptext">The civilizations of the ancient Middle East &#8212; Egypt, Mesopotamia (Babylon, Assyria), Canaan, Persia, and neighboring cultures &#8212; whose religious texts, poetry, and legal codes are used in historical-critical scholarship to interpret the Old Testament by comparison. Parallels between, say, Babylonian lament psalms and the Psalter are taken as evidence of shared literary forms rather than divine revelation.</span></span> religion rather than Scripture&#8217;s own account; the typological layer dissolves, since David&#8217;s kingship carries no covenant significance beyond his political role; and the Christological layer is impossible within the method &#8212; a text without a divine author cannot have been written about Christ centuries before He came. <span class="cite-anchor" id="cite-intro-14">This approach is dominant in secular universities and mainline Protestant seminaries, and it is the most direct challenge to reading the Psalms as Scripture at all.<sup class="ref"><a href="#ref-intro-14">[14]</a></sup></span><br><small><em>Includes: ELCA, PCUSA, United Methodist, Episcopal Church (TEC), United Church of Christ</em></small>
</p>
<p>
Each of these traditions either places an outside authority alongside the text &#8212; a theological system, a council, an office, a method &#8212; or reads it without the Christological witness the text was written to carry. The confessional Lutheran reading does neither. Scripture interprets Scripture.
</p>
<hr>
<p><small><em>The Luther Rose &#8212; Martin Luther&#8217;s Personal Seal</em></small></p>
<div class="image-text-row" style="display: flex; gap: 1.5em; align-items: center; margin-top: 0.75em;">
  <img src="pics/new_seal.png" alt="The Luther Rose &#8212; Martin Luther&#8217;s personal seal" height="260" width="260" style="flex-shrink: 0; mix-blend-mode: multiply; border-radius: 50%; outline: 2px solid black; outline-offset: -7px; display: block;" />
  <div>
    <p>In 1530, <span class="tooltip">Martin Luther<span class="tooltiptext">German Augustinian monk, priest, and professor of theology at the University of Wittenberg (1483&#8211;1546). In 1517, his Ninety-Five Theses challenging the sale of indulgences ignited the Reformation. His central discovery &#8212; that a sinner is justified by grace through faith alone, not by works &#8212; reshaped Western Christianity. He translated the entire Bible into German so ordinary believers could read Scripture for themselves. The confessional Lutheran tradition traces its name and doctrine to his work.</span></span> explained the meaning of his seal in a letter to Lazarus Spengler. Every element carries doctrinal weight &#8212; it is not decoration but a compressed confession of the faith.</p>
    <p><strong>The black cross on the red heart</strong> &#8212; Faith in the Crucified saves us. The cross is black because it mortifies and brings pain &#8212; but the heart retains its natural color, because the cross does not destroy nature; it keeps alive. <em>&#8220;The just shall live by faith.&#8221;</em> <small>Romans 1:17</small></p>
    <p><strong>The white rose</strong> &#8212; Faith gives joy, comfort, and peace. The rose is white, not red, because white is the color of the spirits and angels. This is not the peace the world gives &#8212; it is Christ&#8217;s own peace, which the world cannot take away. <small>John 14:27</small></p>
    <p><strong>The sky-blue field</strong> &#8212; The joy of the Spirit and of faith is already a beginning of the heavenly joy to come. It is real now, grasped in hope, but not yet fully revealed.</p>
    <p><strong>The gold ring</strong> &#8212; The blessedness of heaven lasts forever and has no end. As gold is the most precious of metals, so eternal life surpasses all earthly goods and joys.</p>
    <p>This is the lens through which this study reads the Psalms: the cross at the center, the heart kept alive by it, joy in the promise, hope fixed on what is coming, and the blessedness that has no end.</p>
  </div>
</div>
</details>
<details class="study-section">
<summary>Luther's Preface to the Psalms</summary>
<p>
In 1528, <span class="tooltip">Martin Luther<span class="tooltiptext">German Augustinian monk, priest, and professor of theology at the University of Wittenberg (1483&#8211;1546). In 1517, his Ninety-Five Theses challenging the sale of indulgences ignited the Reformation. His central discovery &#8212; that a sinner is justified by grace through faith alone, not by works &#8212; reshaped Western Christianity. He translated the entire Bible into German so ordinary believers could read Scripture for themselves. The confessional Lutheran tradition traces its name and doctrine to his work.</span></span> wrote a preface to the Psalter for his German Bible translation. It is one of the most important short texts in the history of Christian biblical interpretation &#8212; not as academic commentary but as <span class="tooltip">pastoral<span class="tooltiptext">From the Latin pastor, &#8220;shepherd&#8221; &#8212; the care of souls, the way a shepherd tends a flock. Guiding someone toward prayer and faith, not merely explaining a text to them.</span></span> introduction.
</p>
<hr>
<p><strong>&#8220;A Little Bible&#8221;</strong></p>
<blockquote>
<em>&#8220;I hold the Psalter to be a little Bible and a summary of the Old Testament &#8212; a manual for all Christians. Whoever wants to see the whole of Scripture in a short form may read the Psalms.&#8221;</em>
</blockquote>
<p>
By &#8220;little Bible,&#8221; Luther did not mean an abbreviated Bible. He meant that the Psalms compress the entire movement of Scripture into one book &#8212; creation, fall, covenant, law, promise, lament, trust, praise, and the coming of the Messiah. Every condition of the human soul before God is addressed somewhere in the Psalter. The Psalms span from the depths of abandonment (Psalm 22) to pure, unbroken joy (Psalm 150). Nothing of the soul&#8217;s life before God is outside the Psalter&#8217;s reach.
</p>
<hr>
<p><strong>The Psalter Reveals the Hearts of the Saints</strong></p>
<blockquote>
<em>&#8220;Where else do we find such words of joy as in the psalms of praise and thanksgiving? There you look into the hearts of all the saints as into a garden in full bloom &#8212; yes, as into heaven itself. And where do you find deeper, more sorrowful words of sadness than in the psalms of lamentation? There you look into the hearts of the saints as into death, yes, as into hell itself.&#8221;</em>
</blockquote>
<p>
In most of Scripture, Luther observed, we hear <em>about</em> the saints &#8212; what they did, where they went, what happened to them. In the Psalms, we hear the saints speak: the Psalter does not show us David&#8217;s biography, it shows us David&#8217;s heart, from its highest joy to its deepest sorrow. A psalm of praise carries a joy Luther can only compare to a garden in full bloom, to heaven itself. A psalm of lament carries a sorrow he can only compare to death, to hell itself. Nothing here has passed through a narrator&#8217;s summary &#8212; David speaks that joy or that sorrow himself, rather than someone else describing it for him.
</p>
<hr>
<p><strong>The Psalms Give Us Words</strong></p>
<p>
The Psalter also gives the believer the right words for prayer. Human beings left to themselves in prayer tend toward one of two failures &#8212; either they dress their prayers in <span class="tooltip">artificial piety<span class="tooltiptext">Prayer language that sounds devout but does not match what the person actually thinks or feels &#8212; reciting expected pious-sounding phrases instead of speaking honestly to God.</span></span> that does not match what they actually feel, or they do not pray at all because they cannot find the words. The Psalms solve both problems. They provide words tested in real suffering, real fear, real joy, and real faith &#8212; words already approved by the Holy Spirit, already proven across generations. A person who does not know how to pray need only open the Psalter, find the psalm that names his condition, and pray its words as his own. Those words are already right, even when the one praying them does not yet feel what they say.
</p>
<p>
This is why Luther used the Psalms in personal devotion, in public worship, in catechesis, and in <span class="tooltip">pastoral<span class="tooltiptext">From the Latin pastor, &#8220;shepherd&#8221; &#8212; the care of souls, the way a shepherd tends a flock. Guiding someone toward prayer and faith, not merely explaining a text to them.</span></span> care. He did not treat them as ancient documents to be studied from a distance &#8212; he prayed them. A reader who wants to do the same can use the &#8220;Find a psalm for...&#8221; tool at the bottom of each card, below &#8220;Jump to.&#8221;
</p>
<hr>
<p><strong>The Psalter Promises Christ</strong></p>
<blockquote>
<em>&#8220;The Psalter ought to be a dear and beloved book if for no other reason than this: it promises Christ&#8217;s death and resurrection so clearly and pictures his kingdom and the condition of all Christendom that it might well be called a little Bible.&#8221;</em>
</blockquote>
<p>
Luther read the Psalms as inherently speaking of Christ &#8212; not a separate topic layered on top, but what the words themselves already meant. That Christological meaning was not invented by the Church centuries later &#8212; it was there from the moment the Holy Spirit had David write the words. The suffering, the kingdom, and the resurrection &#8212; each greater than what David himself knew &#8212; are not <span class="tooltip">allegories<span class="tooltiptext">A symbolic reading imposed on the text after the fact &#8212; treating a Christological connection as decorative or added-on meaning, rather than what the Holy Spirit intended the words to say from the beginning.</span></span>. They are the text pointing to Christ. The Psalter is a little Bible because Christ is already in it.
</p>
<hr>
<p><small>Source: Martin Luther, &#8220;Preface to the Psalter&#8221; (1528), in <em>Luther&#8217;s Works</em>, Vol. 35: <em>Word and Sacrament I</em> (Philadelphia: Fortress Press, 1960), pp. 253&#8211;257. Original German: <em>Vorrede auf den Psalter</em>.</small></p>
</details>
<details class="study-section">
<summary>How the Psalter Is Arranged</summary>
<p>
The Psalms are not a diary. They were written by many authors &#8212; <span class="tooltip">David<span class="tooltiptext">Israel&#8217;s most celebrated king (c. 1010&#8211;970 BC), military leader, and poet. Attributed with more psalms than any other author &#8212; 73 in the Hebrew tradition. His life provides the historical context for many lament and trust psalms.</span></span>, <span class="tooltip">Asaph<span class="tooltiptext">A Levitical musician appointed by David as a chief temple worship leader (1 Chronicles 15:17). Attributed with Psalms 50 and 73&#8211;83. The Asaph psalms often deal with theodicy &#8212; the justice of God in the face of suffering and apparent injustice.</span></span>, <span class="tooltip">the Sons of Korah<span class="tooltiptext">A Levitical guild of temple musicians and gatekeepers descended from Korah (Numbers 26:11), the man who led a rebellion against Moses in the wilderness (Numbers 16). Though Korah was destroyed, his sons survived and became a distinguished line of temple servants. Attributed with Psalms 42&#8211;49, 84&#8211;85, 87&#8211;88. Their psalms tend toward longing for God&#8217;s presence and the beauty of worship.</span></span>, <span class="tooltip">Moses<span class="tooltiptext">The prophet and lawgiver through whom God delivered Israel from Egypt and gave the Torah at Sinai. Attributed with Psalm 90 &#8212; the oldest psalm in the Psalter &#8212; a meditation on human frailty before God&#8217;s eternity: &#8220;Lord, you have been our dwelling place in all generations.&#8221;</span></span>, <span class="tooltip">Solomon<span class="tooltiptext">David&#8217;s son and successor as king (c. 970&#8211;931 BC), builder of the First Temple in Jerusalem. Attributed with Psalms 72 and 127. Psalm 72 is a royal prayer for God&#8217;s blessing on the king; Psalm 127 meditates on God&#8217;s sovereignty over human effort and family.</span></span>, and others &#8212; across many centuries, and they are not arranged by authorship or by the order in which they were written. The Psalter is an edited anthology &#8212; compiled and shaped over centuries, likely reaching its final <span class="tooltip">canonical form<span class="tooltiptext"><em>kuh-NON-ih-kul</em><br>The final, authoritative state of a text as received and recognized by the community &#8212; the form in which a collection was fixed and accepted as Scripture. For the Psalter, this refers to the five-book structure as it appears in the Hebrew Bible.</span></span> during or after the <span class="tooltip">Babylonian exile<span class="tooltiptext">The period (c. 597&#8211;538 BC) when the Babylonian empire under Nebuchadnezzar II conquered Jerusalem, destroyed the First Temple, and deported a large portion of the Israelite population to Babylon. It ended when the Persian king Cyrus the Great conquered Babylon and permitted the exiles to return (Ezra 1:1&#8211;4). Many scholars believe the final editing of the Psalter took place during or shortly after this period.</span></span> &#8212; and its arrangement is <span class="tooltip"><em>theological and liturgical</em><span class="tooltiptext"><strong>Theological:</strong> Arranged to teach doctrine &#8212; what the Psalms say about God, sin, covenant, and redemption. <strong>Liturgical:</strong> Arranged for corporate worship use &#8212; for the rhythms of Israel&#8217;s temple calendar and the congregation&#8217;s shared prayer life. Neither principle is chronological or biographical.</span></span>, not biographical.
</p>
<p>
This matters for reading. When Psalm 5 ends in confidence and Psalm 6 opens in crisis &#8212; both are David&#8217;s psalms &#8212; that is not a contradiction or a regression in his faith. They are prayers from different seasons and circumstances, placed side by side because they belong together as <em>types of prayer</em>, not as consecutive diary entries. <span class="tooltip">Faith<span class="tooltiptext">Trust in God based on His character and promises, not on present circumstances or emotional state. In Lutheran theology, faith is not a feeling or achieved certainty but the reception of God&#8217;s word and promise &#8212; which is why genuine faith can coexist with doubt, lament, and apparent absence. The Psalter is the prayer book of faith precisely because it includes both confident praise and raw complaint.</span></span> is not linear &#8212; a soul can pray with certainty in the morning and be undone by evening &#8212; and the Psalter reflects that honestly.
</p>
<p>
The Psalter is structured in <strong>five books</strong>, mirroring the five books of Moses:
</p>
<ul>
<li><strong>Book I</strong> &#8212; Psalms 1&#8211;41 (predominantly <span class="tooltip">Davidic<span class="tooltiptext">Written by or attributed to David. Book I is the most concentrated collection of Davidic psalms in the Psalter.</span></span>; heavy <span class="tooltip">lament<span class="tooltiptext">A psalm genre in which the speaker cries out to God in distress &#8212; describing suffering, complaining, petitioning, and often turning toward trust. Lament is not faithlessness but honest prayer to God in the midst of pain. It is the most common genre in the Psalter.</span></span>)</li>
<li><strong>Book II</strong> &#8212; Psalms 42&#8211;72 (Sons of Korah, Asaph, David)</li>
<li><strong>Book III</strong> &#8212; Psalms 73&#8211;89 (Asaph and <span class="tooltip">others<span class="tooltiptext">Sons of Korah (Pss 84&#8211;85, 87&#8211;88), David (Ps 86), Ethan the Ezrahite (Ps 89)</span></span>; exile and <span class="tooltip">theodicy<span class="tooltiptext"><em>thee-OD-ih-see</em><br>The problem of reconciling God&#8217;s goodness and power with the existence of suffering and evil. Many Asaph psalms wrestle directly with this question &#8212; why do the wicked prosper and the righteous suffer? Book III contains the Psalter&#8217;s most sustained wrestling with God&#8217;s apparent hiddenness.</span></span>)</li>
<li><strong>Book IV</strong> &#8212; Psalms 90&#8211;106 (Moses, anonymous; God&#8217;s reign over all nations)</li>
<li><strong>Book V</strong> &#8212; Psalms 107&#8211;150 (<span class="tooltip">praise crescendo<span class="tooltiptext">The Psalter builds toward praise across its five books. Lament dominates the early psalms; thanksgiving and trust grow through the middle; Book V arrives at sustained, unbroken praise. The collection is structured so that no matter where the reader enters &#8212; grief, fear, repentance &#8212; the whole arc carries him toward doxology.</span></span>; ends in pure <span class="tooltip">doxology<span class="tooltiptext"><em>dok-SOL-uh-jee</em><br>An expression of praise directed to God. Each of the Psalter&#8217;s five books closes with one, and the final five psalms (146&#8211;150) are pure doxology from beginning to end &#8212; each opening and closing with &#8220;Hallelujah&#8221; (Praise the LORD).</span></span>)</li>
</ul>
<p>
Within this structure the psalms are grouped by author, catchword, genre, and liturgical use &#8212; not chronology. The <span class="tooltip">superscriptions<span class="tooltiptext">From the Latin <em>superscriptio</em> &#8212; &#8220;written above.&#8221; The Hebrew titles that appear at the head of 116 of the 150 psalms, containing information about authorship, musical instructions, historical occasion, or genre &#8212; for example, &#8220;A Psalm of David, when he fled from Absalom his son&#8221; (Psalm 3), or &#8220;To the choirmaster, with stringed instruments&#8221; (Psalm 4). They are part of the Masoretic Text &#8212; the authoritative Hebrew Bible &#8212; and are treated as canonical by both Jewish and Christian tradition, though sometimes printed in smaller type or set apart from the psalm body in modern editions.</span></span> confirm this: psalms with historical headings (&#8220;when he fled from Absalom,&#8221; &#8220;after Nathan came to him&#8221;) are scattered throughout the Psalter with no regard for the order those events occurred in David&#8217;s life.
</p>
<p>
The result is a prayer book that transcends any single life. Because the psalms are not locked to a biographical sequence, they are available to every generation in every circumstance. A believer today can pray Psalm 6 in the same crisis David prayed it &#8212; because the psalm is not about David&#8217;s particular Tuesday. It is about the shape of the soul before God.
</p>
<hr>
<p><strong>A Note on Psalm Numbering</strong></p>
<p>
This study follows the <span class="tooltip">Hebrew numbering<span class="tooltiptext">The numbering of the Psalms as they appear in the <em>Masoretic Text</em> &#8212; the authoritative Hebrew Bible established by Jewish scholars between the 6th and 10th centuries AD. Protestant Bibles (ESV, KJV, NASB, NIV, Luther Bible) all follow this numbering. It is the system used in academic biblical scholarship.</span></span>, which is the numbering found in all standard Protestant and Lutheran Bibles. The <span class="tooltip">Greek Septuagint<span class="tooltiptext"><em>SEP-tyoo-uh-jint</em><br>The Greek translation of the Hebrew Old Testament, produced in Alexandria between the 3rd and 1st centuries BC. Abbreviated LXX. The Septuagint was the Bible of the early Church and the Old Testament quoted most often by the New Testament authors. Its psalm numbering follows a different division of certain psalms than the Hebrew text.</span></span> and the Latin <span class="tooltip">Vulgate<span class="tooltiptext"><em>VUL-gayt</em><br>The Latin translation of the Bible completed by Jerome around 405 AD, commissioned by Pope Damasus I. It became the standard Bible of the Western (Roman Catholic) Church for over a thousand years. Its psalm numbering follows the Septuagint rather than the Hebrew text.</span></span> number the Psalms differently &#8212; and Catholic and Eastern Orthodox Bibles follow that tradition.
</p>
<p>
The difference arises from how two pairs of psalms are divided:
</p>
<ul>
<li>Hebrew Psalms 9&#8211;10 are combined into a single psalm in the LXX (Psalm 9). This pushes every psalm from Psalm 10 onward one number lower in the LXX than in the Hebrew.</li>
<li>Hebrew Psalm 147 is split into two psalms in the LXX (Psalms 146&#8211;147), which closes the gap at the end.</li>
</ul>
<p>
The practical result: <strong>for most of the Psalter &#8212; roughly Psalms 10 through 146 &#8212; the Catholic or Orthodox number is one lower than the Protestant number.</strong> Psalm 23 in a Protestant Bible is Psalm 22 in a Catholic Bible. Psalm 51 is Psalm 50. Psalm 110 is Psalm 109.
</p>
<p>
When reading a Church Father, a Catholic commentary, or an Eastern Orthodox source, the reader should expect this offset. It is not a different psalm &#8212; only a different counting convention. The content is the same.
</p>
<p><small>Quick reference: Hebrew 1&#8211;8 = LXX 1&#8211;8 &#183; Hebrew 9&#8211;10 = LXX 9 &#183; Hebrew 11&#8211;113 = LXX 10&#8211;112 &#183; Hebrew 114&#8211;115 = LXX 113 &#183; Hebrew 116 = LXX 114&#8211;115 &#183; Hebrew 117&#8211;146 = LXX 116&#8211;145 &#183; Hebrew 147 = LXX 146&#8211;147 &#183; Hebrew 148&#8211;150 = LXX 148&#8211;150</small></p>
</details>
</details>
<details class="group-accordion">
<summary>Reading Tools</summary>
<details class="study-section">
<summary>Psalm Genres</summary>
<p>
The Psalms were written across many centuries, by many authors, for many occasions, so they are not all the same kind of prayer. The Psalter contains distinct literary genres &#8212; recognizable patterns of structure, voice, and purpose &#8212; and knowing which genre a psalm belongs to tells you what it is doing: crying out in lament, celebrating in praise, confessing sin, or teaching wisdom.
</p>
<p>
Genres can overlap. A psalm may begin as a lament and end in praise. A <span class="tooltip">royal psalm<span class="tooltiptext">A psalm concerning the Davidic king &#8212; his coronation, reign, or victories &#8212; often using language too large for any human ruler to fulfill.</span></span> may contain a confession. The categories below are not strict boundaries but patterns, recurring across the Psalter and giving each psalm its shape.
</p>
<hr>
<p><strong>Lament</strong></p>
<p>
The most common genre in the Psalter. A lament is a direct, urgent cry to God in the midst of suffering &#8212; individual or corporate. Lament is not faithlessness or despair. It is the prayer of a person who believes God hears, is capable of acting, and has not yet acted. The very act of crying out to God is itself a declaration of trust.
</p>
<p>
Most individual laments follow a recognizable structure: <strong>address</strong> (calling on God by name), <strong>complaint</strong> (describing the crisis honestly), <strong>petition</strong> (asking God to act), <strong>expression of trust</strong> (recalling who God is and what He has done), and often a <strong>vow of praise</strong> (committing to give thanks when God delivers). This movement &#8212; from crisis to trust &#8212; is the defining arc of the lament psalm. It does not mean the crisis is resolved. It means the soul has moved through the crisis into the hands of God.
</p>
<p><small>Individual lament: Psalms 3, 5, 6, 13, 22, 51 &#8212; Communal lament: Psalms 44, 74, 79, 80</small></p>
<hr>
<p><strong>Hymn (Praise)</strong></p>
<p>
A direct, sustained address of praise to God &#8212; not for a specific deliverance (see <strong>Thanksgiving</strong> below) but for who God is: His character, His power, His work in creation and history. The hymn typically opens with a call to praise, gives the reason for praise (introduced by &#8220;for&#8221; or &#8220;because&#8221;), and often closes by returning to the opening call. The reasons given are theological, not circumstantial &#8212; God is praised not because things are going well, but because He is God.
</p>
<p><small>Psalms 8, 19, 29, 33, 100, 104, 145&#8211;150</small></p>
<hr>
<p><strong>Thanksgiving</strong></p>
<p>
A psalm of gratitude for a specific, remembered act of God&#8217;s deliverance. Thanksgiving psalms are distinct from hymns: a hymn praises God for who He is in general &#8212; His character and power across all of history. A thanksgiving psalm praises God for what He did <em>here</em>, in this crisis, for this person. The difference is between stepping back to admire the whole canvas and pointing to one moment and saying: <em>that one saved me.</em>
</p>
<p>
The Hebrew word is <span class="tooltip">todah<span class="tooltiptext"><em>toe-DAH</em><br><span class="hebrew-text" dir="rtl">תּוֹדָה</span> (<em>todah</em>) &#8212; from the root <em>yadah</em>, to confess or acknowledge publicly. The <em>todah</em> offering (Leviticus 7:12&#8211;15) was accompanied by spoken testimony before the congregation &#8212; naming the crisis, the prayer, and the deliverance &#8212; so that others could hear and trust.</span></span> &#8212; public acknowledgment of what God has done. In Israel&#8217;s worship, the thanksgiving offering was not a silent transaction. It required spoken testimony before the gathered community, so that others could hear and trust.
</p>
<p>
Thanksgiving psalms follow a recognizable movement: the <strong>crisis recalled</strong>, the <strong>cry that was prayed</strong>, the <strong>deliverance received</strong>, and the <strong>praise that follows</strong>. This movement is the inverse of lament &#8212; lament prays into an unresolved crisis looking forward; thanksgiving looks back at a resolved one. The psalmist has come through and now turns to name what God did. Psalm 30 is the clearest example: David passes from near-death to healing, from God&#8217;s hidden face to His restored favor &#8212; and then turns to tell the congregation. Psalm 116 follows the same arc: &#8220;I was brought low, and he saved me&#8221; &#8212; and now, publicly, before all His people, he lifts the cup of salvation and calls on the name of the LORD.
</p>
<p>
The New Testament carries this tradition forward explicitly. Hebrews 13:15 calls for &#8220;a sacrifice of praise &#8212; the fruit of lips that acknowledge his name&#8221; &#8212; naming the Christian life itself as the fulfillment of the <em>todah</em> offering. And Christ&#8217;s institution of the Lord&#8217;s Supper, followed by singing a hymn (Matthew 26:30 &#8212; almost certainly the <span class="tooltip">Hallel<span class="tooltiptext"><em>hah-LEL</em><br>Psalms 113&#8211;118, sung at the Passover meal. <em>Hallel</em> means praise. These psalms move from Israel&#8217;s deliverance in Egypt (Ps 113&#8211;114) through trust in God (Ps 115&#8211;116) to universal praise (Ps 117&#8211;118). They end with Psalm 118: &#8220;The stone the builders rejected has become the cornerstone&#8221; &#8212; which Christ applies to Himself in Matthew 21:42.</span></span>, Psalms 113&#8211;118), places the Church&#8217;s central act of worship squarely in this tradition. The word <em>Eucharist</em> comes from the Greek <em>eucharistia</em> &#8212; thanksgiving.
</p>
<p><small>Psalms 30, 34, 41, 66, 92, 107, 116, 118, 138</small></p>
<hr>
<p><strong>Royal</strong></p>
<p>
Psalms concerning the king &#8212; his coronation, his warfare, his marriage, his reign, his prayer. The royal psalms make claims about the king that exceed anything an ordinary human ruler could fulfill: a reign to the ends of the earth, an eternal throne, divine sonship, victory over all enemies. David and Solomon never received what these psalms describe. The language is bigger than its human subject &#8212; which is precisely why the New Testament authors read them as <span class="tooltip">messianic<span class="tooltiptext"><em>mess-ee-AN-ik</em><br>Relating to the Messiah &#8212; the anointed deliverer promised throughout the Hebrew Scriptures. In the New Testament, Jesus of Nazareth is identified as the fulfillment of these promises: the Son of David, the eternal King, the one who inherits the nations and rules from Zion. The royal psalms find their full referent not in any human king but in Christ.</span></span>. Psalm 2 is quoted in Acts 13 and Hebrews 1 to establish Christ&#8217;s identity. Psalm 110:1 is the single most-quoted Old Testament verse in the New Testament.
</p>
<p><small>Psalms 2, 18, 20, 21, 45, 72, 89, 101, 110, 132, 144</small></p>
<hr>
<p><strong>Wisdom</strong></p>
<p>
Psalms that teach &#8212; reflecting on the patterns of life, the contrast between the righteous and the wicked, the nature of suffering and prosperity, the fear of God as the foundation of understanding. Wisdom psalms share vocabulary and concerns with Proverbs and Job. They do not address God in direct petition so much as instruct the reader in the way of life. Psalm 1, which opens the entire Psalter, is a wisdom psalm &#8212; it frames everything that follows as a choice between two paths.
</p>
<p><small>Psalms 1, 37, 49, 73, 112, 119, 127, 128, 133</small></p>
<hr>
<p><strong>Penitential</strong> <small><em>(peh-nih-TEN-shul)</em></small></p>
<p>
Psalms of confession &#8212; the soul before God owning its sin, receiving judgment as just, and appealing to God&#8217;s mercy rather than to any righteousness of its own. The Church has historically identified seven penitential psalms, a grouping rooted in early Christian devotion and used in liturgical prayer through the centuries. Psalm 51 &#8212; David&#8217;s confession after the sin with Bathsheba &#8212; is the most complete and most studied of the seven.
</p>
<p><small>The seven penitential psalms: 6, 32, 38, 51, 102, 130, 143</small></p>
<hr>
<p><strong>Songs of Ascent</strong></p>
<p>
Psalms 120&#8211;134 form a distinct collection titled <span class="tooltip"><em>Shir HaMa&#8216;alot</em><span class="tooltiptext">&#x05E9;&#x05C1;&#x05B4;&#x05D9;&#x05E8; &#x05D4;&#x05DE;&#x05B7;&#x05BC;&#x05E2;&#x05B2;&#x05DC;&#x05D5;&#x05B9;&#x05EA; &#8212; literally &#8220;Song of the Goings-Up&#8221; or &#8220;Song of Ascents.&#8221; The most natural reading is that these were pilgrimage psalms, sung on the journey up to Jerusalem for the three annual festivals: Passover, Weeks, and Booths. The approach to Jerusalem required literal climbing &#8212; the city sits in the Judean highlands.</span></span> &#8212; Song of Ascents. These fifteen short psalms were sung by pilgrims traveling to Jerusalem for the three major festivals. They are poems of homecoming, of longing, of trust on the road, of arrival at the house of God. Together they trace the journey of a soul moving toward worship.
</p>
<p><small>Psalms 120&#8211;134. Psalm 121 (&#8220;I lift up my eyes to the hills&#8221;) and Psalm 130 (&#8220;Out of the depths I cry to you&#8221;) are among the most beloved in this collection.</small></p>
<hr>
<p><strong>Imprecatory</strong> <small><em>(IM-preh-kuh-tor-ee)</em></small></p>
<p>
Psalms that call on God to judge, punish, or destroy the wicked. The word comes from the Latin <em>imprecari</em> &#8212; to invoke evil upon. These are the most theologically jarring passages in the Psalter. They include specific, graphic petitions: broken teeth, shattered nations, children dashed against rock. Modern readers often want to soften them, skip them, or dismiss them as sub-Christian. None of those responses is adequate.
</p>
<blockquote>
<em>&#8220;O God, break the teeth in their mouths;<br>
tear out the fangs of the young lions, O LORD!&#8221;</em><br>
<small>Psalm 58:6</small>
</blockquote>
<blockquote>
<em>&#8220;Blessed shall he be who takes your little ones<br>
and dashes them against the rock!&#8221;</em><br>
<small>Psalm 137:9</small>
</blockquote>
<p>
Three things give these psalms their proper frame.
</p>
<p>
<strong>First, they are prayers, not actions.</strong> The psalmist is not taking vengeance &#8212; he is handing judgment to God. The very act of crying out to God rather than acting is an acknowledgment that justice belongs to God alone. Paul quotes Deuteronomy 32:35 &#8212; &#8220;Vengeance is mine, I will repay, says the Lord&#8221; &#8212; precisely to forbid personal retaliation and redirect justice to God. <small>Romans 12:19</small> The imprecatory psalms do exactly this: they place the unbearable weight of unpunished evil in God&#8217;s hands. That is not the opposite of faith. It is faith.
</p>
<p>
<strong>Second, they are cries for justice, not personal spite.</strong> Psalm 137 was written in Babylon. The Babylonians had not merely defeated Israel &#8212; they had slaughtered children, burned the Temple, and deported a people from the land God gave them. The psalmist does not pick up a sword. He prays. He asks that Babylon receive what Babylon gave. That is not cruelty &#8212; it is the demand that God be just, that wickedness not stand forever, that the powerful not devour the weak without consequence.
</p>
<p>
<strong>Third, the New Testament does not abandon these psalms &#8212; it uses them.</strong> <span class="cite-anchor" id="cite-intro-15">Psalm 69 is one of the most <span class="tooltip">messianically applied<span class="tooltiptext">Cited or interpreted in the New Testament as finding their fulfillment in Christ. Psalm 69 is quoted more frequently in the New Testament than any other psalm except Psalm 22 and Psalm 110.</span></span> psalms in the New Testament.<sup class="ref"><a href="#ref-intro-15">[15]</a></sup></span> Jesus quotes it from the cross: &#8220;I thirst&#8221; fulfills Psalm 69:21. John 2:17 applies Psalm 69:9 to Christ&#8217;s cleansing of the Temple. Peter quotes the imprecatory verse of Psalm 109 &#8212; &#8220;May his office another take&#8221; &#8212; to justify choosing a replacement for Judas. <small>Acts 1:20</small> The apostles did not edit out the judgment portions. They recognized them as part of the same Spirit-breathed text that promises mercy.
</p>
<p>
<span class="cite-anchor" id="cite-intro-16"><span class="tooltip">Luther<span class="tooltiptext">In his lectures on the Psalms (<em>Dictata super Psalterium</em>, 1513&#8211;1515) and later writings, Luther interpreted the imprecatory psalms as the voice of the Church under persecution, crying out for God&#8217;s vindication. He did not read them as the personal malice of the individual psalmist but as the just complaint of the people of God against sin, death, and the devil.</span></span> read the imprecatory psalms as the voice of the Church under persecution crying out for God&#8217;s judgment on evil itself &#8212; sin, death, the devil, and their instruments in history. They are not the expression of a private grudge. They are the prayer of the oppressed that God would be what He has declared Himself to be: a God of justice. The final answer to these prayers is not an army &#8212; it is the Last Day, when God will judge the living and the dead and all things will be made right.<sup class="ref"><a href="#ref-intro-16">[16]</a></sup></span>
</p>
<p><small>Principal imprecatory psalms: 35, 58, 69, 83, 109, 137, 140. Elements of imprecation appear throughout the Psalter in psalms otherwise classified under other genres.</small></p>
</details>
<details class="study-section">
<summary>Hebrew Poetry</summary>
<p>
The Psalms are poems, and Hebrew poetry works differently from English poetry. English verse depends on <span class="tooltip">meter<span class="tooltiptext">A regular rhythmic pattern in verse, organized by stressed and unstressed syllables. English poetry (Shakespeare, Milton, Keats) depends heavily on meter &#8212; iambic pentameter being the most common form. Hebrew verse has approximate stress patterns but is not primarily metrical in the strict English sense.</span></span> and rhyme; Hebrew verse depends on <strong>parallelism</strong> &#8212; the relationship between one line and the next.
</p>
<p>
Parallelism is the single most important tool a reader can bring to the Psalter. Every psalm uses it, from the first line to the last. Understanding it changes what a reader hears when the text appears to repeat itself &#8212; because it almost never does.
</p>
<hr>
<p><strong>Synonymous Parallelism &#8212; the second line restates the first</strong></p>
<p>
The second line says the same thing as the first &#8212; but with different words, different images, or greater intensity. It is not repetition. It is deepening.
</p>
<blockquote>
<em>&#8220;The heavens declare the glory of God, /<br>
and the sky above proclaims his handiwork.&#8221;</em><br>
<small>Psalm 19:1</small>
</blockquote>
<p>
&#8220;Heavens&#8221; and &#8220;sky above&#8221; are not two different locations. &#8220;Declare&#8221; and &#8220;proclaims&#8221; are not two different actions. The second line does what a second brushstroke does &#8212; it fills in the same image with more detail, more weight. The reader is meant to dwell longer in the idea, not move past it.
</p>
<blockquote>
<em>&#8220;O LORD, how many are my foes! /<br>
Many are rising against me.&#8221;</em><br>
<small>Psalm 3:1</small>
</blockquote>
<p>
The second line here is not adding a new fact &#8212; it is pressing the first line deeper into the reader&#8217;s hearing. The repetition of &#8220;many&#8221; is the point. David is surrounded and overwhelmed, and the poetry replicates that feeling by refusing to move on.
</p>
<hr>
<p><strong>Antithetic Parallelism &#8212; the second line contrasts the first</strong></p>
<p>
The second line sets the first line against its opposite. The contrast is the meaning. Both lines are needed to see what either one is saying.
</p>
<blockquote>
<em>&#8220;For the LORD knows the way of the righteous, /<br>
but the way of the wicked will perish.&#8221;</em><br>
<small>Psalm 1:6</small>
</blockquote>
<p>
This is the closing verse of Psalm 1 &#8212; and it is the entire psalm compressed into two lines. The righteous are known by God; the wicked perish. Two paths, set side by side. Neither line makes full sense without the other. Antithetic parallelism is the poetry of the <span class="tooltip">Law and Gospel<span class="tooltiptext">The central distinction in Lutheran theology. The Law is everything Scripture says about what God demands &#8212; it reveals sin, condemns, and shows what is owed but cannot be paid. The Gospel is everything Scripture says about what God gives &#8212; the promise of forgiveness, life, and salvation in Christ, received by faith alone. Every biblical text functions as one or the other.</span></span> distinction carried into verse &#8212; what God demands and what happens when it is not met, placed directly against what God gives and where it leads.
</p>
<hr>
<p><strong>Synthetic Parallelism &#8212; the second line advances the first</strong></p>
<p>
The second line does not restate or contrast &#8212; it extends. It carries the thought forward, adds a result, specifies a location, or completes what the first line opened.
</p>
<blockquote>
<em>&#8220;I cried aloud to the LORD, /<br>
and he answered me from his holy hill.&#8221;</em><br>
<small>Psalm 3:4</small>
</blockquote>
<p>
The first line states the action: David cried out. The second line states what followed: God answered, from a specific place. It is not restating; it is completing. Action and result, held in a single couplet.
</p>
<blockquote>
<em>&#8220;O LORD, in the morning you hear my voice; /<br>
in the morning I prepare a sacrifice for you and watch.&#8221;</em><br>
<small>Psalm 5:3</small>
</blockquote>
<p>
God hears David&#8217;s voice in the morning (first line). David prepares and watches in the morning (second line). The second line specifies what the prayer looks like &#8212; arranged like a sacrifice, offered in faith, followed by watchful waiting. The first line is the covenant claim; the second line is the discipline that flows from it.
</p>
<hr>
<p><strong>The Rule for Reading</strong></p>
<p>
When a psalm line appears to say the same thing twice, do not skip the second line. Ask: <em>what is the second line doing to the first?</em>
</p>
<ul>
<li>If it restates with different words &#8212; it is intensifying. Dwell in it.</li>
<li>If it contrasts &#8212; the meaning lives in the gap between the two halves. Read them together.</li>
<li>If it extends or completes &#8212; the second line is the answer, the result, or the specification the first line pointed toward.</li>
</ul>
<p>
Hebrew poetry does not waste lines. The Holy Spirit chose this form, through these human authors, because poetry compresses more meaning into fewer words than prose can. A psalm couplet is not two ideas &#8212; it is one idea seen from two angles simultaneously. That is why the psalms reward slow reading. That is also why parallelism survives translation better than the sound-based devices of most ancient poetry: its meaning lives in the structure of the lines, not in the sound of the words.
</p>
<hr>
<p><strong>Acrostic Psalms</strong></p>
<p>
Several psalms are written as <span class="tooltip">acrostics<span class="tooltiptext"><em>AK-roh-stik</em><br>A poem in which each line or section begins with successive letters of the alphabet. In Hebrew, the aleph-bet has 22 letters. An acrostic psalm works through all 22, with each verse or stanza beginning with the next letter in order. The form itself carries theological weight &#8212; it signals comprehensiveness: from A to Z, everything that can be said on this subject has been said.</span></span> &#8212; poems structured so that each verse or stanza begins with the next letter of the Hebrew <span class="tooltip">aleph-bet<span class="tooltiptext">The Hebrew alphabet, consisting of 22 consonants. The name comes from the first two letters: <em>aleph</em> (<span class="hebrew-text" dir="rtl">&#x05D0;</span>) and <em>bet</em> (<span class="hebrew-text" dir="rtl">&#x05D1;</span>). Hebrew is written right to left.</span></span> in sequence. Psalm 119 is the most extensive in Scripture: 176 verses, divided into 22 stanzas of 8 verses each, one stanza per Hebrew letter, every verse within each stanza beginning with the same letter.
</p>
<p>
The form is not a literary game. An acrostic declares: <em>everything that can be said is being said</em> &#8212; A to Z, beginning to end, nothing withheld. Psalm 119 puts the form to its fullest use, praising God&#8217;s Word as perfect, sufficient, and delightful. The structure is the argument: no part of God&#8217;s Word is left unsaid. These acrostic patterns are entirely invisible in English translation but are part of the original text.
</p>
<p><small>Other acrostic psalms: 9&#8211;10 (which together form a single acrostic), 25, 34, 37, 111, 112, 145.</small></p>
<hr>
<p><small>Further reading: Robert Alter, <em>The Book of Psalms: A Translation with Commentary</em> (2007). Alter&#8217;s work on parallelism is the most precise English-language treatment of Hebrew poetic structure in the Psalter. His translation preserves the line structure of the Hebrew more faithfully than most English versions and is worth reading alongside this study.</small></p>
</details>
<details class="study-section">
<summary>Musical Terms and Superscriptions</summary>
<p>
Most psalms open with a heading &#8212; a line set above the text containing information about authorship, historical occasion, genre, or performance instructions. These <span class="tooltip">superscriptions<span class="tooltiptext">From the Latin <em>superscriptio</em> &#8212; &#8220;written above.&#8221; The Hebrew titles that appear at the head of 116 of the 150 psalms, containing information about authorship, musical instructions, historical occasion, or genre &#8212; for example, &#8220;A Psalm of David, when he fled from Absalom his son&#8221; (Psalm 3), or &#8220;To the choirmaster, with stringed instruments&#8221; (Psalm 4). They are part of the Masoretic Text &#8212; the authoritative Hebrew Bible &#8212; and are treated as canonical by both Jewish and Christian tradition, though sometimes printed in smaller type or set apart from the psalm body in modern editions.</span></span> are part of the canonical Scripture. Some of their terms are straightforward. Others have uncertain meanings &#8212; words that appear rarely in Scripture and whose exact sense has been debated for centuries. That uncertainty is itself significant: it confirms that the Psalms were living liturgical documents, composed and used in a musical tradition that no longer survives intact.
</p>
<hr>
<p><strong>&#8220;To the choirmaster&#8221; &#8212; <span class="hebrew-text" dir="rtl">לַמְנַצֵּחַ</span> (<em>lamnatzeach</em>)</strong></p>
<p>
Appears in 55 psalm superscriptions. The root <span class="hebrew-text" dir="rtl">נָצַח</span> (<em>natzach</em>) carries the sense of overseeing or directing &#8212; the &#8220;chief musician&#8221; or &#8220;director of music&#8221; responsible for temple worship. Psalms marked this way were designated for public, corporate performance under musical leadership. They were not private compositions &#8212; they were prepared for the congregation.
</p>
<hr>
<p><strong>&#8220;A Psalm of David&#8221; &#8212; <span class="hebrew-text" dir="rtl">מִזְמוֹר לְדָוִד</span> (<em>mizmor l&#8217;David</em>)</strong></p>
<p>
<em>Mizmor</em> &#8212; a song performed with stringed accompaniment. The preposition <em>l&#8217;</em> can mean &#8220;of&#8221; (by David), &#8220;for&#8221; (dedicated to David), or &#8220;in the style of&#8221; (in the Davidic tradition). <span class="cite-anchor" id="cite-intro-17">The majority usage across the Psalter and the New Testament&#8217;s own attribution support reading these as psalms David wrote.<sup class="ref"><a href="#ref-intro-17">[17]</a></sup></span> 73 psalms carry this heading.
</p>
<hr>
<p><strong>Selah &#8212; <span class="hebrew-text" dir="rtl">סֶלָה</span> (<em>selah</em>, pronounced <em>SEE-lah</em>)</strong></p>
<p>
Appears 71 times &#8212; not in superscriptions but embedded within the psalm texts themselves. Its exact meaning is unknown. It does not appear elsewhere in the Hebrew Bible with enough context to settle its sense. The leading proposals:
</p>
<ul style="display:flex;flex-direction:column;gap:0.75em;">
<li><strong>A musical interlude</strong> &#8212; a signal for instruments to play while singers pause. The most widely held view. The <span class="tooltip">Septuagint<span class="tooltiptext"><em>SEP-tyoo-uh-jint</em><br>The Greek translation of the Hebrew Old Testament, produced in Alexandria between the 3rd and 1st centuries BC. Abbreviated LXX. The Septuagint was the Bible of the early Church and the Old Testament quoted most often by the New Testament authors.</span></span> translates <em>selah</em> as <em>diapsalma</em> &#8212; &#8220;instrumental interlude.&#8221;</li>
<li><strong>A call to lift the voice</strong> &#8212; from the root <span class="hebrew-text" dir="rtl">סָלַל</span> (<em>salal</em>), to lift up or exalt. An instruction to sing with greater volume or intensity at that moment.</li>
<li><strong>A pause for reflection</strong> &#8212; a liturgical signal to stop and consider what was just sung before continuing.</li>
</ul>
<p>
Whatever its precise function, <em>selah</em> tends to appear at a theologically weighted moment &#8212; after a confession of trust, after a statement of God&#8217;s faithfulness, after a sharp turn in the psalm&#8217;s argument. It is rarely incidental. When a reader encounters <em>selah</em>, the appropriate response is to stop, re-read the line before it, and let it land. That pause is likely the effect <em>selah</em> was designed to produce.
</p>
<hr>
<p><strong>Maskil &#8212; <span class="hebrew-text" dir="rtl">מַשְׂכִּיל</span> (<em>maskil</em>, pronounced <em>MAS-keel</em>)</strong></p>
<p>
Appears in 13 superscriptions: Psalms 32, 42, 44, 45, 52&#8211;55, 74, 78, 88, 89, 142. From the root <span class="hebrew-text" dir="rtl">שָׂכַל</span> (<em>sakal</em>) &#8212; to have insight, to be wise, to act prudently. The term likely designates a psalm of instruction or a &#8220;skillfully composed&#8221; poem &#8212; one written with particular literary care, intended to impart understanding. Several of the most theologically dense psalms in the Psalter carry this heading.
</p>
<hr>
<p><strong>Miktam &#8212; <span class="hebrew-text" dir="rtl">מִכְתָּם</span> (<em>miktam</em>, pronounced <em>MIK-tam</em>)</strong></p>
<p>
Appears in 6 superscriptions, all Davidic: Psalms 16, 56, 57, 58, 59, 60. Meaning uncertain. Proposals include &#8220;inscription&#8221; (a poem meant to be engraved or fixed permanently), &#8220;atonement poem,&#8221; or a term for a specific musical style or register. All six psalms deal with situations of danger, deliverance, and trust in God&#8217;s faithfulness under threat.
</p>
<hr>
<p><strong>Shiggaion &#8212; <span class="hebrew-text" dir="rtl">שִׁגָּיוֹן</span> (<em>shiggayon</em>, pronounced <em>shig-AY-on</em>)</strong></p>
<p>
Appears only in Psalm 7&#8217;s superscription and in Habakkuk 3:1. Likely related to the root <span class="hebrew-text" dir="rtl">שָׁגָה</span> (<em>shagah</em>) &#8212; to wander or reel. Most scholars take it to indicate an irregular, passionate meter &#8212; a poem that does not follow a fixed rhythmic pattern, reflecting intense emotional agitation. Psalm 7 is a prayer under false accusation, and the form may mirror the distress of its content.
</p>
<hr>
<p><strong>Instrument and tune designations</strong></p>
<p>
Several superscriptions specify the instruments that accompanied a psalm. <em>Neginoth</em> (<span class="hebrew-text" dir="rtl">נְגִינוֹת</span>) &#8212; stringed instruments (Psalms 4, 6, 54, 55, 67, 76). <em>Nehiloth</em> (<span class="hebrew-text" dir="rtl">נְחִילוֹת</span>) &#8212; likely wind instruments or flutes (Psalm 5 only). <em>Gittith</em> (<span class="hebrew-text" dir="rtl">גִּתִּית</span>) &#8212; possibly an instrument associated with the town of Gath, or a vintage melody (Psalms 8, 81, 84). Others specify a named tune: &#8220;The Doe of the Dawn&#8221; (Psalm 22), &#8220;Do Not Destroy&#8221; (Psalms 57&#8211;59, 75), &#8220;The Lily&#8221; (Psalms 45, 69). These were apparently well-known melodies to which psalm texts were set &#8212; the way a modern hymnal carries a tune name alongside the words. The melodies are lost.
</p>
</details>
</details>
<details class="group-accordion">
<summary>Reference</summary>
<details class="study-section">
<summary>Key Terms and Phrases</summary>
<p>
The Psalms return to the same handful of words again and again &#8212; not because the poets lacked vocabulary, but because these words carry the weight of Israel&#8217;s entire relationship with God. Recognizing them on sight, and hearing the Hebrew behind them, changes what a familiar line can say. The terms below are grouped by what they describe rather than listed alphabetically.
</p>
<hr>
<p><strong>God&#8217;s Covenant Character</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Steadfast love</strong> &#8212; <span class="tooltip">chesed<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D7;&#x05B6;&#x05E1;&#x05B6;&#x05D3;</span> <span class="transliteration">(chesed)</span></span><span class="definition-list">God&#8217;s covenant loyalty &#8212; a committed, faithful love, merciful and unearned, flowing from God&#8217;s own character rather than the recipient&#8217;s merit.</span></span></span>. Already explored in the Psalm 6 verse notes; arguably the single most important word in the Psalter&#8217;s vocabulary of grace.</li>
<li><strong>Steadfast love and faithfulness</strong> &#8212; <span class="tooltip">chesed ve&#8217;emet<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D7;&#x05B6;&#x05E1;&#x05B6;&#x05D3; &#x05D5;&#x05B6;&#x05D0;&#x05B1;&#x05DE;&#x05B6;&#x05EA;</span> <span class="transliteration">(chesed ve&#8217;emet)</span></span><span class="definition-list">A fixed word-pair naming God&#8217;s reliability from two angles at once.</span></span></span>, a fixed pair appearing throughout the Psalter (25:10; 40:11; 57:3; 61:7; 85:10; 89:14). <em>Chesed</em> is the commitment that does not depend on merit; <em>emet</em> is the truthfulness that does not waver. The pair is synonymous parallelism compressed into a single phrase.</li>
<li><strong>Faithfulness</strong> &#8212; <span class="tooltip">emunah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D0;&#x05B1;&#x05DE;&#x05D5;&#x05E0;&#x05B8;&#x05D4;</span> <span class="transliteration">(emunah)</span></span><span class="definition-list">From the same root as &#8220;Amen&#8221; &#8212; reliability, steadiness.</span></span></span> &#8212; God&#8217;s reliability; He does not go back on His word (Ps 36:5). The ground for trusting His promises when circumstances argue otherwise.</li>
<li><strong>Mercy</strong> &#8212; <span class="tooltip">rachamim<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E8;&#x05B7;&#x05D7;&#x05B2;&#x05DE;&#x05B4;&#x05D9;&#x05DD;</span> <span class="transliteration">(rachamim)</span></span><span class="definition-list">Related to <em>rechem</em>, &#8220;womb&#8221; &#8212; visceral, parental compassion.</span></span></span> &#8212; distinct from <em>chesed</em>&#8217;s covenant-loyalty sense, this is mercy grounded in compassion, the way a parent feels toward a child (Ps 103:13).</li>
<li><strong>Gracious</strong> &#8212; <span class="tooltip">channun<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D7;&#x05B7;&#x05E0;&#x05BC;&#x05D5;&#x05E0;</span> <span class="transliteration">(channun)</span></span><span class="definition-list">Disposed to give favor that is not earned.</span></span></span> &#8212; frequently paired with &#8220;merciful&#8221; in the liturgical formula drawn from Exodus 34:6, echoed throughout the Psalter (86:15; 103:8; 145:8).</li>
<li><strong>For Your name&#8217;s sake</strong> &#8212; <span class="tooltip">l&#8217;ma&#8217;an shemekha<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05DC;&#x05B0;&#x05DE;&#x05B7;&#x05E2;&#x05B2;&#x05DF; &#x05E9;&#x05B0;&#x05DE;&#x05B6;&#x05DA;</span> <span class="transliteration">(l&#8217;ma&#8217;an shemekha)</span></span><span class="definition-list">An appeal to God&#8217;s own reputation, not the petitioner&#8217;s merit.</span></span></span> &#8212; when David prays this way (23:3; 25:11; 143:11), he is not bargaining; he is asking God to be faithful to who He has already revealed Himself to be.</li>
<li><strong>Name</strong> &#8212; <span class="tooltip">shem<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E9;&#x05B5;&#x05DD;</span> <span class="transliteration">(shem)</span></span><span class="definition-list">Not a label, but the sum of revealed character and reputation.</span></span></span> &#8212; to praise God&#8217;s name (8:1) or trust in it (33:21) is to engage with who God has shown Himself to be, not merely to use a word.</li>
</ul>
<hr>
<p><strong>Power, Protection, and Royal Imagery</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Arm</strong> &#8212; <span class="tooltip">zeroa<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D6;&#x05B0;&#x05E8;&#x05D5;&#x05B9;&#x05E2;</span> <span class="transliteration">(zeroa)</span></span><span class="definition-list">Strength exercised in action.</span></span></span> &#8212; the standard image for power deployed, especially in deliverance: &#8220;with your mighty arm&#8221; (77:15).</li>
<li><strong>Hand</strong> &#8212; <span class="tooltip">yad<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D9;&#x05B8;&#x05D3;</span> <span class="transliteration">(yad)</span></span><span class="definition-list">Active power and personal involvement.</span></span></span> &#8212; to fall &#8220;into His hand&#8221; (31:5) is to be under God&#8217;s direct care or judgment, depending on context.</li>
<li><strong>Right hand</strong> &#8212; <span class="tooltip">yamin<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D9;&#x05B8;&#x05DE;&#x05B4;&#x05D9;&#x05DF;</span> <span class="transliteration">(yamin)</span></span><span class="definition-list">The place of favor, strength, and shared authority.</span></span></span> &#8212; to sit at someone&#8217;s right hand is to share their honor (16:11; 110:1).</li>
<li><strong>Horn</strong> &#8212; <span class="tooltip">qeren<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E7;&#x05B6;&#x05E8;&#x05B6;&#x05DF;</span> <span class="transliteration">(qeren)</span></span><span class="definition-list">Drawn from a horned animal&#8217;s strength &#8212; a fixed metaphor for power and dignity.</span></span></span> &#8212; &#8220;the horn of my salvation&#8221; (18:2). To have one&#8217;s horn lifted up is to be exalted; cut off, to be humiliated (89:17).</li>
<li><strong>Rock</strong> &#8212; <span class="tooltip">tsur<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E6;&#x05D5;&#x05E8;</span> <span class="transliteration">(tsur)</span></span><span class="definition-list">An immovable place of refuge.</span></span></span> &#8212; one of the Psalter&#8217;s most frequent divine titles (18:2; 62:7). Unlike a fortress built by human hands, the Rock was already there before anyone took shelter in it.</li>
<li><strong>Upholds</strong> &#8212; <span class="tooltip">samakh<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E1;&#x05B8;&#x05DE;&#x05B7;&#x05DA;</span> <span class="transliteration">(samakh)</span></span><span class="definition-list">A hand braced under a falling weight.</span></span></span> &#8212; God sustaining what would otherwise fall (37:24; 145:14) &#8212; not sympathy from a distance, but active support.</li>
</ul>
<hr>
<p><strong>Worship and the Gathered People</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Bless</strong> &#8212; <span class="tooltip">barakh<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D1;&#x05BC;&#x05B5;&#x05E8;&#x05B5;&#x05DA;</span> <span class="transliteration">(barakh)</span></span><span class="definition-list">Shares a root with &#8220;knee&#8221; &#8212; to bend in praise.</span></span></span> &#8212; runs in both directions: God blesses His people with favor, and His people bless Him back in praise (&#8220;Bless the LORD, O my soul,&#8221; 103:1).</li>
<li><strong>Blessed</strong> &#8212; <span class="tooltip">barukh<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D1;&#x05BC;&#x05B8;&#x05E8;&#x05D5;&#x05DA;</span> <span class="transliteration">(barukh)</span></span><span class="definition-list">The passive form &#8212; a settled, objective state of favor.</span></span></span> &#8212; opens Psalm 1 and closes Psalm 2 (2:12); names a state before God, not a felt emotion.</li>
<li><strong>Praise the LORD</strong> &#8212; <span class="tooltip">halleluyah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D4;ַ&#x05DC;&#x05BC;&#x05B0;&#x05DC;&#x05D5;&#x05BC;&#x05D9;&#x05B8;&#x05D4;</span> <span class="transliteration">(hallelu-Yah)</span></span><span class="definition-list">An imperative plural &#8212; a summons to others to join in praise.</span></span></span> &#8212; not a description but a command, addressed corporately; the shortened divine name <em>Yah</em> sits inside the word itself.</li>
<li><strong>New song</strong> &#8212; <em>shir chadash</em> (&#x05E9;&#x05B4;&#x05D9;&#x05E8; &#x05D7;&#x05B8;&#x05D3;&#x05B8;&#x05E9;) &#8212; opens several hymns (33:3; 96:1; 98:1; 144:9), marking a fresh act of God&#8217;s deliverance met with fresh words, not just repetition of the old ones.</li>
<li><strong>Courts of the LORD</strong> &#8212; <em>chatsrot</em> (&#x05D7;&#x05B7;&#x05E6;&#x05B0;&#x05E8;&#x05D5;&#x05BA;&#x05EA;) &#8212; the open enclosures of the Temple precincts, the place of access to God&#8217;s presence among His gathered people (84:2, 10; 100:4). Desire for the courts is desire for nearness to God, not merely the building.</li>
<li><strong>Great congregation</strong> &#8212; <em>qahal rav</em> (&#x05E7;&#x05B8;&#x05D4;&#x05B8;&#x05DC; &#x05E8;&#x05B8;&#x05D1;) &#8212; the full gathered assembly of Israel at worship (22:25; 35:18). Praise given &#8220;in the great congregation&#8221; is given publicly, before the whole covenant community.</li>
<li><strong>Presence</strong> &#8212; <span class="tooltip">panim<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E4;&#x05B8;&#x05E0;&#x05B4;&#x05D9;&#x05DD;</span> <span class="transliteration">(panim)</span></span><span class="definition-list">Literally &#8220;face&#8221; &#8212; relational, not merely positional.</span></span></span> &#8212; to seek God&#8217;s &#8220;face&#8221; (27:8) is to seek personal access to Him; to have Him &#8220;hide His face&#8221; (13:1) is to feel His absence, whether or not His character has changed.</li>
<li><strong>Zion</strong> &#8212; <span class="tooltip">Tsiyyon<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E6;&#x05B4;&#x05D9&#x05BC;&#x05D5;&#x05B9;&#x05DF;</span> <span class="transliteration">(Tsiyyon)</span></span><span class="definition-list">David&#8217;s captured fortress, later the Temple mount and the whole reality of God dwelling among His people.</span></span></span> (2 Samuel 5:7; Ps 48:1&#8211;2; 132:13). In the Christological layer, Zion&#8217;s role as God&#8217;s dwelling place anticipates Christ, in whom God dwells among His people fully. <small>John 1:14</small></li>
</ul>
<hr>
<p><strong>Devotion and the Inner Life</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Seek</strong> &#8212; <em>darash</em> / <em>biqqesh</em> (&#x05D3;&#x05B8;&#x05E8;&#x05B7;&#x05E9; / &#x05D1;&#x05B4;&#x05BC;&#x05E7;&#x05BC;&#x05E9;) &#8212; to actively pursue God rather than passively wait, in worship (27:8) or in crisis (105:4). Seeking assumes God is found by those who pursue Him in earnest.</li>
<li><strong>Call</strong> &#8212; <span class="tooltip">qara<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E7;&#x05B8;&#x05E8;&#x05B8;&#x05D0;</span> <span class="transliteration">(qara)</span></span><span class="definition-list">To address God directly, expecting Him to hear.</span></span></span> &#8212; carries the same directness as calling out a person&#8217;s name in a crowd (18:3; 116:4).</li>
<li><strong>Remember</strong> &#8212; <span class="tooltip">zakhar<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D6;&#x05B8;&#x05DB;&#x05B7;&#x05E8;</span> <span class="transliteration">(zakhar)</span></span><span class="definition-list">Never mere mental recall &#8212; an act that moves toward response.</span></span></span> &#8212; when the psalmist asks God to &#8220;remember&#8221; His covenant (25:6; 74:2; 89:47), he is asking God to act on a commitment, not recall a forgotten fact.</li>
<li><strong>Meditate</strong> &#8212; <span class="tooltip">hagah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D4;&#x05B8;&#x05D2;&#x05B8;&#x05D4</span> <span class="transliteration">(hagah)</span></span><span class="definition-list">Literally to murmur, mutter, or growl.</span></span></span> &#8212; opens Psalm 1:2; likely describes reading Scripture aloud in a low voice, repeating it until it shaped the reader from the inside.</li>
<li><strong>Fear (of the LORD)</strong> &#8212; <span class="tooltip">yir&#8217;ah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D9;&#x05B4;&#x05E8;&#x05B0;&#x05D0;&#x05B8;&#x05D4</span> <span class="transliteration">(yir&#8217;ah)</span></span><span class="definition-list">Not terror, but reverent awe that orders a whole life.</span></span></span> &#8212; the precondition for wisdom, not its opposite (111:10; 112:1).</li>
</ul>
<hr>
<p><strong>Justice and the Way of Life</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Just / Justice</strong> &#8212; <span class="tooltip">mishpat<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05DE;&#x05B4;&#x05E9;&#x05B0;&#x05E4;&#x05B8;&#x05D0;</span> <span class="transliteration">(mishpat)</span></span><span class="definition-list">Judging rightly, giving each party what is due.</span></span></span> &#8212; especially in defense of the powerless (9:8; 72:1&#8211;2; 146:7). Paired with righteousness so often that the two function as nearly one idea.</li>
<li><strong>Righteous</strong> &#8212; <span class="tooltip">tsaddiq<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E6;&#x05B7;&#x05D3;&#x05BC;&#x05B4;&#x05D9;&#x05E7;</span> <span class="transliteration">(tsaddiq)</span></span><span class="definition-list">One who meets the standard of what is right in relationship.</span></span></span> &#8212; Psalm 1 frames the entire Psalter around the contrast between the righteous and the wicked (1:6).</li>
<li><strong>Righteousness</strong> &#8212; <span class="tooltip">tsedeq / tsedaqah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E6;&#x05B6;&#x05D3;&#x05B6;&#x05E7; / &#x05E6;&#x05B0;&#x05D3;&#x05B8;&#x05E7;&#x05B8;&#x05D4</span> <span class="transliteration">(tsedeq / tsedaqah)</span></span><span class="definition-list">Applied to God&#8217;s character, His acts of deliverance, and the standard His people are measured by.</span></span></span> (11:7; 71:15). In the Christological layer, the righteousness the Psalms demand and the righteousness Christ provides are the same righteousness, met from opposite directions &#8212; Law and Gospel converging on a single word.</li>
<li><strong>Paths</strong> &#8212; <em>ma&#8217;gal</em> (&#x05DE;&#x05B7;&#x05E2;&#x05B0;&#x05D2;&#x05B8;&#x05DC;) &#8212; the worn tracks a traveler follows; &#8220;paths of righteousness&#8221; (23:3) is not an abstraction but a concrete, walkable way of life.</li>
<li><strong>Ways</strong> &#8212; <span class="tooltip">derekh<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D3;&#x05B6;&#x05E8;&#x05B6;&#x05DA;</span> <span class="transliteration">(derekh)</span></span><span class="definition-list">A person&#8217;s whole manner of life, the road they are actually on.</span></span></span> &#8212; to ask God to &#8220;teach me your ways&#8221; (25:4) is to ask for a life reoriented at the level of direction, not just isolated decisions.</li>
</ul>
<hr>
<p><strong>Deliverance and Rescue</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Deliver</strong> &#8212; <span class="tooltip">natsal<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05E0;&#x05B7;&#x05E6;&#x05B7;&#x05DC;</span> <span class="transliteration">(natsal)</span></span><span class="definition-list">To be snatched out of immediate danger.</span></span></span> &#8212; used most often of rescue from specific threats: enemies, sickness, the grave (6:4; 7:1; 31:15).</li>
<li><strong>Redeem</strong> &#8212; <span class="tooltip">ga&#8217;al<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D2;&#x05B8;&#x05D0;&#x05B7;&#x05DC;</span> <span class="transliteration">(ga&#8217;al)</span></span><span class="definition-list">A kinsman&#8217;s legal duty to buy back a relative&#8217;s land, freedom, or life (cf. Ruth 4).</span></span></span> &#8212; applied to God, it casts His deliverance as a Redeemer-kinsman&#8217;s rightful reclaiming of what belongs to Him (19:14; 49:15; 130:8).</li>
<li><strong>Salvation</strong> &#8212; <span class="tooltip">yeshu&#8217;ah<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D9;&#x05B0;&#x05E9;&#x05D5;&#x05B0;&#x05E2;&#x05B8;&#x05D4</span> <span class="transliteration">(yeshu&#8217;ah)</span></span><span class="definition-list">Same root as the name <em>Joshua</em> &#8212; and, in Greek, <em>Jesus</em>.</span></span></span> &#8212; deliverance that is total: rescue from danger and restoration to wholeness together (3:8; 27:1).</li>
<li><strong>Saints</strong> &#8212; <span class="tooltip">chasidim<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D7;&#x05B2;&#x05E1;&#x05B4;&#x05D9;&#x05D3;&#x05B4;&#x05D9;&#x05DD;</span> <span class="transliteration">(chasidim)</span></span><span class="definition-list">Literally &#8220;chesed-ones&#8221; &#8212; those bound to God by His covenant loyalty.</span></span></span> &#8212; not a claim to moral perfection but to covenant relationship; those who belong to God through His <em>chesed</em> are, by definition, His saints (30:4; 116:15).</li>
</ul>
<hr>
<p><small><strong>Selah</strong> is also one of the Psalter&#8217;s most frequently asked-about words &#8212; see <strong>Musical Terms and Superscriptions</strong> above for its full treatment.</small></p>
</details>
<details class="study-section">
<summary>Further Reading</summary>
<p>
The resources below extend the study beyond what these pages cover. Each one is listed with a short note on what it gives you, so you can pick what fits where you are.
</p>
<hr>
<p><strong>Verse-by-verse commentary</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Derek Kidner</strong>, <em>Psalms</em> (Tyndale Old Testament Commentaries, 2 vols., 1973&#8211;1975) &#8212; The most useful single-author commentary for a serious lay reader. Compact, precise, and Christologically honest without forcing the text. Reads well alongside this study.</li>
<li><strong>Martin Luther</strong>, <em>First Lectures on the Psalms</em> (<em>Dictata super Psalterium</em>, 1513&#8211;1515), in <em>Luther&#8217;s Works</em>, Vols. 10&#8211;11 &#8212; Luther&#8217;s own verse-by-verse engagement with the Psalms, foundational for the reading approach used here. Dense but rewarding. Start with Psalm 1 and follow him through it.</li>
</ul>
<hr>
<p><strong>Prayer and devotion</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Dietrich Bonhoeffer</strong>, <em>Psalms: The Prayer Book of the Bible</em> (1940, ~80 pages) &#8212; The best short book on how to actually pray the Psalms rather than just read about them. Written from a Lutheran perspective. Covers lament, praise, and the imprecatory psalms with unusual clarity. Read it in one sitting.</li>
<li><strong>C.S. Lewis</strong>, <em>Reflections on the Psalms</em> (1958) &#8212; Not a commentary. Lewis works through the parts of the Psalter that trouble modern readers: the cursings, the apparent self-righteousness, the rawness of the laments. He is not a Lutheran &#8212; but he is honest, and the difficulties he raises are real ones worth wrestling with.</li>
</ul>
<hr>
<p><strong>Hebrew poetry and literary structure</strong></p>
<ul style="display:flex;flex-direction:column;gap:0.6em;">
<li><strong>Robert Alter</strong>, <em>The Book of Psalms: A Translation with Commentary</em> (2007) &#8212; Already noted in the Hebrew Poetry section above. The most precise English-language treatment of how Hebrew verse works. His translation preserves the line structure of the Hebrew more faithfully than most English versions. Use it alongside your primary Bible.</li>
<li><strong>Tremper Longman III</strong>, <em>How to Read the Psalms</em> (1988) &#8212; A short, readable guide to genre, structure, and interpretive method. Good starting point if the Hebrew Poetry section above opened questions you want to follow further.</li>
</ul>
</details>
<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="howto-ref-1"><a href="#howto-cite-1" class="ref-back">&#x21A9;</a> This is what a footnote source looks like &#8212; the numbered marker in the text jumped you here. Click the arrow to return.</li>
    <li id="ref-intro-2"><a href="#cite-intro-2" class="ref-back">&#x21A9;</a> 2 Samuel 7:12&#8211;16 &#8212; God&#8217;s oath to David: &#8220;Your house and your kingdom shall be made sure forever before me. Your throne shall be established forever.&#8221; This covenant does not simply promise a lasting dynasty; it promises a throne with a permanent occupant &#8212; one no mortal son of David could hold. Peter interprets the covenant directly in Acts 2:29&#8211;31: knowing God &#8220;had sworn with an oath to him that he would set one of his descendants on his throne,&#8221; David &#8220;foresaw and spoke about the resurrection of the Christ.&#8221; The Davidic office was always oriented toward Christ, not merely extended to him. <small>See also Psalm 132:11; Luke 1:32&#8211;33; Hebrews 1:5.</small></li>
    <li id="ref-intro-3"><a href="#cite-intro-3" class="ref-back">&#x21A9;</a> Luke 24:44&#8211;45 &#8212; <em>&#8220;Then he said to them, &#8216;These are my words that I spoke to you while I was still with you, that everything written about me in the Law of Moses and the Prophets and the Psalms must be fulfilled.&#8217; Then he opened their minds to understand the Scriptures.&#8221;</em> Christ himself named the Psalms as a category of Scripture that had always spoken of him; the three-layer Christological reading is not a method imposed by the Church but the reading Christ taught and the apostles received. <small>See also Matthew 26:24; John 5:46.</small></li>
    <li id="ref-intro-4"><a href="#cite-intro-4" class="ref-back">&#x21A9;</a> 2 Timothy 3:16&#8211;17 &#8212; &#8220;All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.&#8221; 2 Peter 1:20&#8211;21 confirms the mechanism behind that claim: &#8220;no prophecy was ever produced by the will of man, but men spoke from God as they were carried along by the Holy Spirit&#8221; &#8212; the Psalms, as prophetic Scripture, share this same divine origin. This inspiration does not require the human author to have witnessed a vision. Scripture itself distinguishes directly quoted divine speech from a human author&#8217;s own inspired description of God &#8212; Psalm 2:6, &#8220;I have set my King on Zion, my holy hill,&#8221; shifts into God&#8217;s own first-person words, while verse 4, &#8220;He who sits in the heavens laughs,&#8221; is the psalmist&#8217;s own description, not a quotation. Both carry the same Spirit-given authority. <small>See also Isaiah 40:8 &#8212; &#8220;The grass withers, the flower fades, but the word of our God will stand forever&#8221; &#8212; the ground for the claim that the Psalms endure across every generation.</small></li>
    <li id="ref-intro-5"><a href="#cite-intro-5" class="ref-back">&#x21A9;</a> Psalm 3&#8217;s own superscription: &#8220;A Psalm of David, when he fled from Absalom his son&#8221; &#8212; naming the exact historical crisis behind the psalm. Psalm 137:1: &#8220;By the waters of Babylon, there we sat down and wept, when we remembered Zion&#8221; &#8212; the psalm identifies its own setting as the Babylonian exile.</li>
    <li id="ref-intro-6"><a href="#cite-intro-6" class="ref-back">&#x21A9;</a> 1 Peter 1:10&#8211;12 &#8212; &#8220;Concerning this salvation, the prophets who prophesied about the grace that was to be yours searched and inquired carefully, inquiring what person or time the Spirit of Christ in them was indicating when he predicted the sufferings of Christ and the subsequent glories&#8230; It was revealed to them that they were serving not themselves but you.&#8221; Peter states directly that the prophets sometimes wrote of realities beyond their own understanding &#8212; the same gap this layer identifies between what David wrote in Psalm 22 and what David himself lived through.</li>
    <li id="ref-intro-7"><a href="#cite-intro-7" class="ref-back">&#x21A9;</a> Acts 2:25&#8211;31 &#8212; Peter&#8217;s full argument at Pentecost: quoting Psalm 16:8&#8211;11 (&#8220;you will not abandon my soul to Hades, or let your Holy One see corruption&#8221;), he notes that David &#8220;both died and was buried, and his tomb is with us to this day&#8221; &#8212; David&#8217;s own flesh saw corruption. Being a prophet, David &#8220;foresaw and spoke about the resurrection of the Christ, that he was not abandoned to Hades, nor did his flesh see corruption.&#8221;</li>
    <li id="ref-intro-8"><a href="#cite-intro-8" class="ref-back">&#x21A9;</a> Matthew 27:46 &#8212; Jesus quotes Psalm 22:1 directly (&#8220;My God, my God, why have you forsaken me?&#8221;). The Gospel writers record the rest of the crucifixion in the same psalm&#8217;s own language: Matthew 27:35 and John 19:23&#8211;24 (dividing his garments and casting lots, Psalm 22:18); Matthew 27:39&#8211;43 (mocking, &#8220;let God rescue him,&#8221; echoing Psalm 22:7&#8211;8). What David wrote of but never lived, the Gospels record Christ actually enduring.</li>
    <li id="ref-intro-9"><a href="#cite-intro-9" class="ref-back">&#x21A9;</a> Westminster Confession of Faith, Chapter VII: &#8220;Of God&#8217;s Covenant with Man&#8221; (1647) &#8212; the defining statement of Reformed covenant theology. It distinguishes the Covenant of Works (made with Adam, requiring perfect obedience) from the Covenant of Grace (administered through Christ, requiring faith). This framework organizes the entire biblical narrative under covenant categories; a psalm is read by asking which covenant it belongs to, rather than whether it kills or gives life in the Lutheran Law-Gospel sense. The Presbyterian, Dutch Reformed, and many Baptist confessions follow this structure.</li>
    <li id="ref-intro-10"><a href="#cite-intro-10" class="ref-back">&#x21A9;</a> Georges Florovsky, <em>Bible, Church, Tradition: An Eastern Orthodox View</em> (Belmont, MA: Nordland, 1972). Florovsky&#8217;s &#8220;neo-patristic synthesis&#8221; holds that Orthodox theology must be continuously renewed by return to the Fathers, and that Scripture is properly read only within the Tradition of the Church. See also the Quinisext Council (Trullo, 692 AD), Canon 19, which established that the Fathers&#8217; interpretations are normative for the Church&#8217;s reading of Scripture.</li>
    <li id="ref-intro-11"><a href="#cite-intro-11" class="ref-back">&#x21A9;</a> Compare Graeme Goldsworthy, <em>Preaching the Whole Bible as Christian Scripture</em> (Grand Rapids: Eerdmans, 2000) &#8212; who reads the entire Old Testament through a consistent Christological and typological grid &#8212; with John Goldingay, <em>Psalms</em> (Baker Commentary on the Old Testament Wisdom and Psalms, 3 vols., 2006&#8211;2008) &#8212; who reads the Psalms primarily in their historical context without systematic typological application. Both are widely used Evangelical scholars. The difference illustrates that without a binding confessional framework, Christological reading becomes a matter of individual judgment rather than hermeneutical obligation.</li>
    <li id="ref-intro-12"><a href="#cite-intro-12" class="ref-back">&#x21A9;</a> Rashi (Rabbi Shlomo Yitzchaki, 1040&#8211;1105), <em>Commentary on Psalms</em> &#8212; the most influential medieval Jewish commentator on the Hebrew Bible. Rashi consistently reads the royal and suffering psalms as referring to David&#8217;s historical circumstances or to the nation of Israel collectively. Extreme suffering language (Psalm 22&#8217;s piercing imagery, Psalm 16&#8217;s deliverance from Sheol) is read as hyperbole &#8212; the heightened register of lament poetry &#8212; or as corporate lament, the nation&#8217;s voice rather than an individual&#8217;s. See also Abraham ibn Ezra (1089&#8211;1167), whose Psalms commentary similarly anchors the language to the historical author and context rather than to messianic fulfillment.</li>
    <li id="ref-intro-13"><a href="#cite-intro-13" class="ref-back">&#x21A9;</a> <em>Dei Verbum</em> (Dogmatic Constitution on Divine Revelation), Vatican II, 1965, §9&#8211;10 &#8212; <em>&#8220;Sacred Tradition and Sacred Scripture form one sacred deposit of the word of God&#8230; The task of authentically interpreting the word of God, whether written or handed on, has been entrusted exclusively to the living teaching office of the Church.&#8221;</em> See also <em>Catechism of the Roman Catholic Church</em>, §80&#8211;83. The Roman Catholic position holds that Scripture and Tradition constitute a single source of revelation, and that the Magisterium alone has binding authority to interpret both. This differs from the Eastern Orthodox position, which also holds Tradition alongside Scripture but locates authority in Patristic consensus and Ecumenical Councils rather than in the office of Rome.</li>
    <li id="ref-intro-14"><a href="#cite-intro-14" class="ref-back">&#x21A9;</a> Hermann Gunkel, <em>Introduction to Psalms: The Genres of the Religious Lyric of Israel</em> (Macon, GA: Mercer University Press, 1998; original German 1933). Gunkel&#8217;s form-critical method classifies the Psalms by genre (lament, hymn, thanksgiving, royal, wisdom) and reads each type in light of comparable ancient Near Eastern literature. Divine authorship, Davidic superscriptions, and Christological meaning are outside the method&#8217;s scope &#8212; the psalms are read as the religious expressions of Israelite communities shaped by their historical circumstances. Gunkel&#8217;s categories remain standard in academic biblical scholarship and are widely taught in mainline Protestant seminaries.</li>
    <li id="ref-intro-15"><a href="#cite-intro-15" class="ref-back">&#x21A9;</a> New Testament citations of Psalm 69: John 2:17 (Ps 69:9 &#8212; zeal for the Temple); John 15:25 (Ps 69:4 &#8212; hated without cause); John 19:28&#8211;29 (Ps 69:21 &#8212; vinegar given to drink); Romans 11:9&#8211;10 (Ps 69:22&#8211;23 &#8212; table as snare); Romans 15:3 (Ps 69:9 &#8212; insults fell on Christ); Acts 1:20 (Ps 69:25 &#8212; his place made desolate, applied to Judas). Six distinct citations, drawn from both the mercy and the judgment portions of the same psalm. The apostles treated Psalm 69 as a unified prophecy of Christ, not selecting only the comfortable verses.</li>
    <li id="ref-intro-16"><a href="#cite-intro-16" class="ref-back">&#x21A9;</a> Martin Luther, <em>First Lectures on the Psalms</em> (<em>Dictata super Psalterium</em>, 1513&#8211;1515), in <em>Luther&#8217;s Works</em>, Vol. 10: <em>Psalms 1&#8211;75</em> and Vol. 11: <em>Psalms 76&#8211;126</em> (St. Louis: Concordia, 1974&#8211;1976). See also <em>Operationes in Psalmos</em> (1519&#8211;1521), partially translated in <em>Luther&#8217;s Works</em>, Vol. 14. In both works Luther consistently interprets the imprecatory psalms through a Christological frame: the one crying out for judgment is ultimately Christ, in whom the Church prays. The psalms of vengeance are not expressions of personal malice but the just complaint of Christ and His Body against sin, death, and the devil &#8212; a complaint that will be answered on the Last Day.</li>
    <li id="ref-intro-17"><a href="#cite-intro-17" class="ref-back">&#x21A9;</a> Matthew 22:43 &#8212; Jesus asks the Pharisees how David, &#8220;in the Spirit,&#8221; calls the Messiah &#8220;Lord,&#8221; quoting Psalm 110:1 and treating David as its author. Acts 2:25 &#8212; Peter introduces his quotation of Psalm 16 by naming David directly as its speaker: &#8220;For David says concerning him&#8230;&#8221;</li>
  </ol>
</div>
</details>
</details>
</div>`
    },

	/* --- PSALM 1 --- */
{   label: "Psalm 1:1",
    title: "The Way of the Righteous",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Synonymous",
    conditions: ["seeking direction"],
    conditionAngle: "help choosing which path to walk — the righteous or the wicked",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:1</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Blessed is the man<br>who walks not in the counsel of the wicked,<br>nor stands in the way of sinners,<br>nor sits in the seat of scoffers;<br><small>(ESV)</small>`],
      KJV: [`Blessed is the man<br>that walketh not in the counsel of the ungodly,<br>nor standeth in the way of sinners,<br>nor sitteth in the seat of the scornful.<br><small>(KJV)</small>`],
      NASB: [`How blessed is the man<br>who does not walk in the counsel of the wicked,<br>Nor stand in the path of sinners,<br>Nor sit in the seat of scoffers!<br><small>(NASB)</small>`],
      NIV: [`Blessed is the one<br>who does not walk in step with the wicked<br>or stand in the way that sinners take<br>or sit in the company of mockers,<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים וּבְדֶרֶךְ חַטָּאִים לֹא עָמָד וּבְמוֹשַׁב לֵצִים לֹא יָשָׁב</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>Blessed</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַשְׁרֵי</span>
            <span class="transliteration">(ashrei)</span>
        </span>
        <span class="definition-list">
            plural construct &#8212; "the happinesses of," used as an interjection
            <hr>
			From <span dir="rtl">אָשַׁר</span> (ashar) &#8212; to go straight, to advance rightly. The root pictures a life moving in the right direction, not a static feeling. Fixed permanently in this construct-plural form &#8212; Hebrew never predicates <em>ashrei</em> onto a subject the way "he is blessed" would in English; ashrei only exclaims over someone already found walking that way.
            <hr>
			Distinct from <span dir="rtl">בָּרוּךְ</span> (barukh) &#8212; the word used when God Himself is the one doing the blessing (see Psalm 5:12). Ashrei instead names the resulting condition: the flourishing state of the one who lives this way.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 32:1, Psalm 41:1, Psalm 112:1, Proverbs 3:13
        </small>
    </span>
</span>

<strong> is </strong>
<span class="tooltip">
    <strong>the man</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הָאִישׁ</span>
            <span class="transliteration">(ha'ish)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">אִישׁ</span> &#8212; (ish) man, person &#8212; with the definite article
            <hr>
			Not "a man" among many options, but a specific, singular figure held up as the pattern.
			<br>Distinct from <span dir="rtl">אָדָם</span> (adam), humanity in general &#8212; <em>ish</em> names one man specifically.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 6:9, 1 Samuel 13:14, Psalm 112:1
        </small>
    </span>
</span>

<p>
'Blessed' names a settled reality already true of this man, not a wish for his good fortune. God reveals what that life looks like by describing him in the third person as an example to follow.
</p>
<hr>

<strong> who </strong>
<span class="tooltip">
    <strong>walks</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הָלַךְ</span>
            <span class="transliteration">(halakh)</span>
        </span>
        <span class="definition-list">
            to walk, to go; qal perfect &#8212; describing a settled, characteristic pattern rather than a single event
            <hr>
			The first and mildest of three verbs of increasing commitment &#8212; casual movement alongside, not yet a decision to stay.
			<hr>
			The negation governing all three verbs in this verse (<span dir="rtl">לֹא</span> + perfect) denotes total, characteristic avoidance &#8212; not "hasn't happened yet," but "this is not the kind of man he is."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 5:22, Genesis 17:1, Micah 6:8
        </small>
    </span>
</span>

<strong> not in the </strong>
<span class="tooltip">
    <strong>counsel</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַּעֲצַת</span>
            <span class="transliteration">(ba'atzat)</span>
        </span>
        <span class="definition-list">
            construct of <span dir="rtl">עֵצָה</span> (etzah), from <span dir="rtl">יָעַץ</span> (ya'ats) &#8212; to advise, to plan, to purpose. Names deliberated counsel, not a careless remark.
            <hr>
			Prefixed here with <span dir="rtl">בְּ</span> (in) &#8212; "in the counsel of."
			<br>The same root names godly counsel elsewhere (Psalm 33:11) &#8212; counsel is marked wicked here by the modifying noun, not by the word itself.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 33:11, 2 Samuel 15:31, Proverbs 1:25, Proverbs 19:20-21
        </small>
    </span>
</span>

<strong> of the </strong>
<span class="tooltip">
    <strong>wicked</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רְשָׁעִים</span>
            <span class="transliteration">(resha'im)</span>
        </span>
        <span class="definition-list">
            plural of <span dir="rtl">רָשָׁע</span> (rasha) &#8212; the guilty one, under judgment, cut off from Israel's worshiping community.
            <hr>
			The direct opposite of <span dir="rtl">צַדִּיק</span> (tzaddik), the righteous &#8212; the same word Psalm 5:12 declares is blessed and crowned.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 5:12, Psalm 37:1, Proverbs 4:14
        </small>
    </span>
</span>

<p>
The "wicked" are not merely rule-breakers, but those who reason about right and wrong on their own terms, in place of God's instruction. To "walk in their counsel" is to let that reasoning become one's own guide for living. Even this mildest form of agreement is enough to exclude someone from that blessed life.
</p>
<hr>

<strong> nor </strong>
<span class="tooltip">
    <strong>stands</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עָמָד</span>
            <span class="transliteration">(amad)</span>
        </span>
        <span class="definition-list">
            to stand, to take a position, to remain; qal perfect, matching <em>halakh</em>'s form
            <hr>
			More deliberate than walking &#8212; a stationary position taken, not just passed through.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:5, Exodus 14:13, Psalm 24:3
        </small>
    </span>
</span>

<strong> in the </strong>
<span class="tooltip">
    <strong>way</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וּבְדֶרֶךְ</span>
            <span class="transliteration">(uvederekh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">דֶרֶךְ</span> (derekh), from <span dir="rtl">דָּרַךְ</span> (darakh) &#8212; to tread. One of the most common words in the Old Testament, over 700 occurrences.
            <hr>
			A common Wisdom-literature metaphor for one's manner of living &#8212; the image itself is ground worn down by repeated walking, not a literal road. Prefixed here with <span dir="rtl">וּ</span> (and) + <span dir="rtl">בְ</span> (in).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 30:15-19, Psalm 1:6, Proverbs 4:18-19
        </small>
    </span>
</span>

<strong> of </strong>
<span class="tooltip">
    <strong>sinners</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">חַטָּאִים</span>
            <span class="transliteration">(chatta'im)</span>
        </span>
        <span class="definition-list">
            intensive noun form of <span dir="rtl">חָטָא</span> (chata) &#8212; to sin, to miss the mark
            <hr>
			Not an isolated lapse but a settled pattern: one whose habitual missing of the mark has become who he is, not just an occasional act.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:5, Genesis 13:13, Proverbs 13:6
        </small>
    </span>
</span>

<p>
A "<span class="tooltip">sinner<span class="tooltiptext">In David's own world, sin was already a precisely defined category, not an abstract idea. Torah had already named sin as a violation of God's covenant standard, incurring real guilt and addressed through the sacrificial system (cf. Leviticus 4-5) &#8212; centuries before the New Testament exposes that standard's full weight and its answer in Christ. See Fulfillment below.</span></span>" is not defined by a single wrongdoing but by a repeated one &#8212; sin has become that person's ordinary way of life, not an occasional exception. To "stand in the way of sinners" is to trade one's own direction for theirs &#8212; no longer just entertaining how they think, but committing to the same course they walk.
</p>
<hr>

<strong> nor </strong>
<span class="tooltip">
    <strong>sits</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יָשָׁב</span>
            <span class="transliteration">(yashav)</span>
        </span>
        <span class="definition-list">
            to sit, to dwell, to settle; qal perfect, matching the other two verbs' form
            <hr>
			The furthest point of the progression &#8212; not passing by, not pausing, but belonging to the place.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 19:1, Psalm 26:4-5
        </small>
    </span>
</span>

<strong> in the </strong>
<span class="tooltip">
    <strong>seat</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וּבְמוֹשַׁב</span>
            <span class="transliteration">(uvemoshav)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">מוֹשַׁב</span> (moshav) &#8212; seat, session, dwelling place
            <hr>
			A fixed place one belongs to &#8212; the opposite of the transience of "walking." Prefixed here with <span dir="rtl">וּ</span> (and) + <span dir="rtl">בְ</span> (in).
			<hr>
			In the Ancient Near East this was often a specific, recognized place &#8212; the city gate or public square where elders and judges gathered to render judgment and shape public opinion. To sit in this "seat" was to hold a public, established position, not just to keep bad company in private.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Ruth 4:1-2, Job 29:7, Psalm 107:32, Proverbs 9:14, 1 Samuel 20:18
        </small>
    </span>
</span>

<strong> of </strong>
<span class="tooltip">
    <strong>scoffers</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">לֵצִים</span>
            <span class="transliteration">(letzim)</span>
        </span>
        <span class="definition-list">
            participle of <span dir="rtl">לוּץ</span> (luts) &#8212; to scoff, to mock; literally "those who mock"
            <hr>
			An active participle, not a fixed label &#8212; this names someone presently, continually engaged in scorn. A Wisdom-literature term for one who has grown contemptuous of correction &#8212; the furthest stage of settled folly.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 1:22, Proverbs 9:7-8, Proverbs 13:1, Psalm 119:51
        </small>
    </span>
</span>

<p>
'Sits' names a settled state &#8212; belonging to the place. 'Seat' names a real place of authority &#8212; where judgment was rendered and opinion shaped. 'Scoffers' names someone actively, continually mocking. To take this seat is to judge and mock others from that same authority. "Scoffer" belongs to the vocabulary of Proverbs, which names the target of that contempt precisely: <span id="cite-1" class="cite-anchor">not merely ignoring correction, but hating the one who gives correction.<sup class="ref"><a href="#ref-1">[1]</a></sup></span> <span id="cite-2" class="cite-anchor">That same contempt extends even to God's own law.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
Psalm 1 is the doorway to the whole Psalter &#8212; a Wisdom psalm placed first to teach the reader how to read everything that follows: as a choice between two ways <small>(cf. Deuteronomy 30:15-19)</small>.
</p>
<p>
The psalmist describes what the blessed man refuses in verse 1, in careful detail, before what he does next in verse 2. Turning from wickedness is the blessed life's first movement &#8212; before delight in God's Law, not after.
</p>
<p>
The three verbs &#8212; walk, stand, sit &#8212; are not decoration. The psalmist uses them to trace a single life moving from casual proximity to settled identity, and the three groups &#8212; the wicked, sinners, scoffers &#8212; deepen in the same direction, from those merely under judgment to those who have grown openly contemptuous of correction. He describes a man who never took even the first step down that path.
</p>
<p>
Wisdom literature was <span class="tooltip">Israel<span class="tooltiptext">The covenant nation descended from Jacob, renamed Israel by God in Genesis 32:28 &#8212; the people among whom this Wisdom literature first took shape.</span></span>'s shared genre with the wider Ancient Near East &#8212; the same kind of instructional collection found in Egyptian and Mesopotamian texts, used to train the young and those who would lead. Like much of that tradition, this literature was very likely taught aloud long before being gathered into writing <small>(cf. Proverbs 25:1)</small>. Psalm 1 and Psalm 2 together form the entrance to the Psalter: Psalm 1 in the personal <span class="tooltip">piety<span class="tooltiptext">Reverent devotion to God lived out in daily obedience &#8212; not outward religious performance, but a life ordered by His Word.</span></span> of the righteous individual, Psalm 2 in the corporate hope of the coming King. Like the rest of wisdom literature, the psalmist opens with an example to follow rather than a commandment to obey &#8212; the same pattern found in Psalm 32:1 (<em>&#8220;Blessed is the one whose transgression is forgiven&#8221;</em>) and Proverbs 3:13 (<em>&#8220;Blessed is the one who finds wisdom&#8221;</em>), unlike how the Ten Commandments open (<em>&#8220;You shall...&#8221;</em>).
</p>
<p>
<span class="tooltip">David<span class="tooltiptext">Israel&#8217;s most celebrated king (c. 1010&#8211;970 BC), military leader, and poet. Attributed with more psalms than any other author &#8212; 73 in the Hebrew tradition. His life provides the historical context for many lament and trust psalms.</span></span> is later called "righteous" not because he never sinned, but because &#8212; like the blessed man here &#8212; he did not belong to the company named in Psalm 1. <span id="cite-3" class="cite-anchor">Psalm 5 ends with him counted among "the righteous," crowned with favor.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
No descendant of Adam has ever matched this description of the blessed man. <span id="cite-4" class="cite-anchor">Even David, called righteous in Psalm 5:12, took up the wicked's own counsel: to cover his adultery with Bathsheba, he wrote orders for Joab to place Uriah at the front of the fiercest fighting, then withdraw and leave him to die. David confessed that same plan as sin himself.<sup class="ref"><a href="#ref-4">[4]</a></sup></span> <span id="cite-5" class="cite-anchor">The apostle Paul reaches that same verdict &#8212; none is righteous, not one &#8212; quoting Psalm 14, but applying the very righteous/wicked framework the psalmist lays down here as the Psalter's own starting point.<sup class="ref"><a href="#ref-5">[5]</a></sup></span> Apart from Christ, God holds every reader to this verse as Law &#8212; a standard no reader keeps by trying harder &#8212; exposing every reader's own failure before Christ is ever named as the one who kept that standard. No one had become this blessed man.
</p>
<p><em>Christ as the Blessed Man</em></p>
<p>
<span id="cite-6" class="cite-anchor">This Psalm is to be understood of Christ alone &#8212; he is the mark and the goal to which the blessed man directs all his aims.<sup class="ref"><a href="#ref-6">[6]</a></sup></span>
Christ is the truly Blessed Man &#8212; the one who never walked in the wicked's counsel, never stood in sinners' way, never sat in scoffers' seat. God blesses believers only because He joins them to Christ, the true <span class="tooltip">firstfruits<span class="tooltiptext">The first portion of a harvest, set apart and offered to God as a pledge that the rest of the crop belongs to Him too (Leviticus 23:10). Paul uses the same image in 1 Corinthians 15:20 for Christ's resurrection guaranteeing believers' own.</span></span> &#8212; and what is true of Him becomes true of believers too.
</p>
<p>
<span id="cite-10" class="cite-anchor">Luther observed that every worldly search for blessedness fails: the philosophers sought blessedness in virtue, the common people in pleasure, and neither found what they were looking for &#8212; only the one who loves God's Law has.<sup class="ref"><a href="#ref-10">[10]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>A Promise Whose Meaning Came Later</em></p>
<p>
<span id="cite-7" class="cite-anchor">God had already bound Himself to specific promises behind this blessedness &#8212; to Abraham, that all the families of the earth would be blessed through Christ, his own descendant; to David, that his throne would stand forever in Christ's own eternal kingdom, the kingdom David's throne only foreshadowed.<sup class="ref"><a href="#ref-7">[7]</a></sup></span>
Every one of them pointed toward a single Blessed Man who had not yet come.
</p>
<p>
<span id="cite-8" class="cite-anchor">Christ, David's own descendant, now holds that throne &#8212; the promise made to David is not a memory but a present reality.<sup class="ref"><a href="#ref-8">[8]</a></sup></span>
<span id="cite-9" class="cite-anchor">God fulfills that same promise &#8212; a new heart, inscribed with His Law &#8212; not through human effort, but through what He Himself does in the one joined to Christ.<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Watch the small compromises, not just the big ones.</em> You rarely fall into scoffing in a single step. Notice when casual association with wickedness becomes a position you're comfortable defending, and when a defended position becomes a seat you no longer want to leave. The earlier you notice the walk, the easier turning back becomes.
</p>
<p>
<em>Test every counsel against God's Word, not against a feeling or an experience.</em> Wicked counsel substitutes someone's own reasoning for God's instruction &#8212; and a strong feeling or a personal experience can do the same, quietly replacing Scripture with your own authority. When they conflict, trust the Word, not the feeling.
</p>
<p>
<em>Correction from a person is only the first test &#8212; correction from God's own Word is the real one.</em> The scoffer's contempt does not end with hating whoever reproves him &#8212; that contempt reaches all the way to hating God's Word itself, which the blessed man delights in instead (v. 2). When God's Word confronts you, that response &#8212; resentment or delight &#8212; is what actually separates a scoffer from the blessed man.
</p>
<p>
<em>What you turn toward defines the blessed life as much as what you avoid.</em> Refusing bad company is the first movement, not the whole of the blessed life &#8212; delight in God's Law, taken up in the next verse, is where the blessed life actually lives.
</p>
<p>
<em>You are not blessed because you have avoided every wicked counsel.</em> No one has. You are blessed because God has joined you to the One who did &#8212; giving you His path as if you had walked that path yourself, just as He gives you His righteousness in Psalm 5:12.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I have not walked as the blessed man walks. I have let my own reasoning replace Your instruction, turned what should have been a single failure into a habit, and grown defensive rather than grateful when corrected. Christ alone never walked in that counsel, never stood in that way, never sat in that seat &#8212; He is the one truly Blessed Man. At the cross, He bore the guilt of my reasoning, my habits, and my contempt for correction. Forgive what is true of me, and join me to Him, so that His path becomes my path and His delight in Your Law becomes my own.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Proverbs 9:8 &#8212; <em>"Do not reprove a scoffer, or he will hate you; reprove a wise man, and he will love you."</em> The scoffer's contempt for correction is not passive disinterest but active hostility toward the one who corrects him.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Psalm 119:51 &#8212; <em>"The insolent utterly deride me, but I do not turn away from your law."</em> The scoffer's derision is not limited to personal rebuke &#8212; that derision reaches even the one who keeps God's law for its own sake.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> Psalm 5:5, 11-12 &#8212; David distinguishes himself throughout the psalm from "the boastful" and "evildoers" (v. 5) and aligns himself with "those who take refuge" in God (v. 11); the psalm's closing declaration that God "bless[es] the righteous" and "cover[s] him with favor as with a shield" (v. 12) is David's own confident conclusion about himself, not a general statement about someone else.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> 2 Samuel 11 &#8212; David's adultery with Bathsheba, and the written order to Joab that placed Uriah at the front of the fiercest fighting so he would be killed. Psalm 51:1-4 &#8212; David's own confession of that same sin.</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Romans 3:10-12 &#8212; Paul's verdict that none is righteous quotes Psalm 14:1-3 (repeated in Psalm 53:1-3), not this psalm directly &#8212; but that verdict applies the same righteous/wicked framework Psalm 1 establishes as the Psalter's own doorway category.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">↩</a> Martin Luther, commentary on Psalm 1, from his second lecture series on the Psalms (Wittenberg, 1519): "This Psalm is to be understood of Christ only. He is the mark and the goal to which the man that is 'blessed' is to direct all his aims." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text.</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">↩</a> Genesis 12:3 &#8212; <em>"...and in you all the families of the earth shall be blessed."</em> Galatians 3:16 &#8212; Paul reads that promised "offspring" as one descendant, not many: Christ. 2 Samuel 7:12-16 &#8212; God's promise to David that his throne would be established forever. Luke 1:32-33 &#8212; the angel Gabriel tells Mary that Christ will reign on David's throne forever, in a kingdom that will never end. Both promises stand behind the blessedness Psalm 1:1 describes &#8212; a bond God had already made.</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">↩</a> Acts 2:29-36 &#8212; Peter argues at Pentecost that David, though dead and buried, spoke of one of his own descendants whom God would seat on his throne; that descendant is Jesus, whom God raised and exalted. The promise to David is fulfilled in a living king, not a historical memory.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">↩</a> Ezekiel 36:26; Jeremiah 31:33 &#8212; God's promise to remove the heart of stone and write His Law on the heart directly. Fulfilled not by human resolve but by God's own act in the one joined to Christ (cf. the <em>regeneration</em> tooltip, Psalm 5:12).</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">↩</a> Martin Luther, commentary on Psalm 1, from his second lecture series on the Psalms (Wittenberg, 1519): "There is a common inquiry among men concerning blessedness... yet all who have ever thus inquired have wandered from the knowledge of true blessedness... [the greatest philosophers] have placed true blessedness in virtue... whereas the common people... [made] blessedness to consist in carnal pleasure... This teacher... gives this only true definition of blessedness which is wholly unknown to men &#8212; that he is the &#8216;blessed&#8217; man who loves the law of God." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text.</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH AMEN</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 1:2",
    title: "Delight in the Law of the LORD",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:2</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`but his delight is in the law of the LORD,<br>and on his law he meditates day and night.<br><small>(ESV)</small>`],
      KJV: [`But his delight is in the law of the LORD;<br>and in his law doth he meditate day and night.<br><small>(KJV)</small>`],
      NASB: [`But his delight is in the Law of the LORD,<br>And on His Law he meditates day and night.<br><small>(NASB)</small>`],
      NIV: [`but whose delight is in the law of the LORD,<br>and who meditates on his law day and night.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">כִּי אִם בְּתוֹרַת יְהוָה חֶפְצוֹ וּבְתוֹרָתוֹ יֶהְגֶּה יוֹמָם וָלָיְלָה</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>But</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כִּי אִם</span>
            <span class="transliteration">(ki im)</span>
        </span>
        <span class="definition-list">
            two Hebrew particles combined into a firmer form of the ordinary word for "but" &#8212; used after a negative clause to mean "but rather," "only," "except."
            <hr>
			Marks what happens instead of a refusal &#8212; here, replacing verse 1's threefold "not... nor... nor."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 15:4, Genesis 32:26, Amos 3:7
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>his delight</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">חֶפְצוֹ</span>
            <span class="transliteration">(cheftzo)</span>
        </span>
        <span class="definition-list">
            from <span dir="rtl">חָפֵץ</span> (chaphets) &#8212; to take pleasure in, to desire.
            <hr>
			Hebrew word order actually places "in the law of the LORD" before "his delight" &#8212; the object of delight fronted for emphasis, matching how "LORD" is fronted in Psalm 5:12.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 112:1, Psalm 40:8
        </small>
    </span>
</span>

<p>
"But" introduces "his delight" as the answer to verse 1's threefold refusal &#8212; not one more refused behavior like walking, standing, or sitting, but actual desire for God's law.
</p>
<hr>

<strong> is in the </strong>
<span class="tooltip">
    <strong>law</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּתוֹרַת</span>
            <span class="transliteration">(betorat)</span>
        </span>
        <span class="definition-list">
            construct of <span dir="rtl">תּוֹרָה</span> (torah), from <span dir="rtl">יָרָה</span> (yarah) &#8212; to teach, to direct
            <hr>
			Broader than a list of rules &#8212; instruction, direction, teaching. Prefixed here with <span dir="rtl">בְּ</span> (in).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 6:6-9, Joshua 1:8, Psalm 119:97
        </small>
    </span>
</span>

<strong> of the </strong>
<span class="tooltip">
    <strong>LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God &#8212; I AM / He Who Is
            <hr>
			This delight is not in law in the abstract, but in instruction from the specific covenant God who speaks (see Psalm 5:12).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>

<p>
<span id="cite-1" class="cite-anchor">David uses this same phrase &#8212; <em>torat YHWH</em>, "the law of the LORD" &#8212; to open one of the Psalter's own most direct praises of that law.<sup class="ref"><a href="#ref-1">[1]</a></sup></span> This man's delight rests on the same law David elsewhere calls perfect.
</p>
<hr>

<strong> and on his </strong>
<span class="tooltip">
    <strong>law</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וּבְתוֹרָתוֹ</span>
            <span class="transliteration">(uvetorato)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">תּוֹרָה</span> (torah) + 3ms suffix &#8212; the same word repeated, now "his law"
            <hr>
			The instruction named "the LORD's" a moment ago is now called his own &#8212; not a second law, but the first one taken to heart.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 119:97, Romans 7:22
        </small>
    </span>
</span>

<strong> he </strong>
<span class="tooltip">
    <strong>meditates</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יֶהְגֶּה</span>
            <span class="transliteration">(yehgeh)</span>
        </span>
        <span class="definition-list">
            qal imperfect of <span dir="rtl">הָגָה</span> (hagah) &#8212; an onomatopoetic root: to murmur, growl, moan
            <hr>
			Used of a lion growling over its prey and a dove moaning in distress elsewhere &#8212; here, a low, audible repetition. Reading Scripture aloud, turned over on the tongue, not merely scanned with the eyes.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 31:4, Isaiah 38:14, Joshua 1:8
        </small>
    </span>
</span>

<p>
This instruction is the blessed man's own, taken to heart. Reading this law aloud, in a low murmur, again and again, shows that internal reality. <span id="cite-2" class="cite-anchor">The same verb for "meditate" and the same phrase "day and night" come from the LORD's charge to <span class="tooltip">Joshua<span class="tooltiptext">Moses' successor, who led Israel into the promised land and the conquest of Canaan (Joshua 1:1-2). God's charge to keep the Book of the Law in his mouth, meditating on that law day and night, was addressed to one leader &#8212; Psalm 1 opens that same charge to every reader.</span></span>, once addressed to a single leader &#8212; a charge Psalm 1 now gives to every reader.</span><sup class="ref"><a href="#ref-2">[2]</a></sup>
</p>
<hr>

<strong> </strong>
<span class="tooltip">
    <strong>day and night</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יוֹמָם וָלָיְלָה</span>
            <span class="transliteration">(yomam valailah)</span>
        </span>
        <span class="definition-list">
            adverbial "day" + "and night" &#8212; a merism
            <hr>
			Names both extremes to mean the whole: not literally every waking and sleeping hour without exception, but constantly, at every available time.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Joshua 1:8, Nehemiah 1:6
        </small>
    </span>
</span>

<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
In verse 1 the psalmist traces the man's progression across three verbs &#8212; walk, stand, sit &#8212; from casual proximity to settled identity. In verse 2, his delight names an actual desire, and his meditation, returned to day and night, names the action that desire produces &#8212; the second line specifying what the first only named.
</p>
<p>
In verse 1 the psalmist describes a man who already avoids wickedness &#8212; not one still learning to. In verse 2 he describes a man who returns to God's law whenever the chance comes, not only once.
</p>
<p>
The psalmist points to what this delight and meditation produce, coming next in verse 3: <em>"He is like a tree planted by streams of water that yields its fruit in its season, and its leaf does not wither."</em> What the blessed man delights in constantly in verse 2 becomes, in verse 3, a fruit that does not wither.
</p>
<p>
Together, the psalmist lays out the psalm's whole choice across verses 1 and 2 &#8212; refusal, then devotion &#8212; before showing what either path produces.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, God requires this same devotion from every reader &#8212; constant, day and night &#8212; a standard no one sustains by their own strength. <span id="cite-3" class="cite-anchor">The apostle Paul confessed as much centuries after this psalm was written: he delighted in God's law in his inner being, yet found sin itself waging war against that very delight, holding him captive to sin's law instead.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> His delight was genuine, but that delight was not the constant, day and night devotion God requires.
</p>
<p><em>Joshua's Charge, and a Greater Joshua</em></p>
<p>
God first gave this exact charge to Joshua alone: meditate on this Book of the Law day and night, and prosper.<sup class="ref"><a href="#ref-2">[2]</a></sup> Where Joshua was charged to meditate on God's Law, Christ lived that Law perfectly: <span id="cite-4" class="cite-anchor">Hebrews puts this same psalm's words in Christ's own mouth at His incarnation &#8212; "I have come to do your will, O God" &#8212; and the psalm itself continues, one verse later, "I delight to do your will, O my God; your law is within my heart."<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>
<p>
This same Joshua led Israel into the promised land <span id="cite-5" class="cite-anchor">&#8212; but the rest they found there was not the final rest God had promised<sup class="ref"><a href="#ref-5">[5]</a></sup></span>, and his own name, <em>Yehoshua</em>, "the LORD saves," remained only a promise as well. Christ fulfills both: He leads His people into the true rest Joshua's own conquest only foreshadowed, and carries that same name, in its later contracted form (<em>Yeshua</em>) &#8212; the LORD who saves, come in the flesh.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>The Spirit Gives What Effort Could Not</em></p>
<p>
<span id="cite-6" class="cite-anchor">Sin does not surrender the moment a believer comes to faith &#8212; the same war that held Paul captive continues. But a believer's righteousness before God was never determined by winning that war. What the law could not produce because human weakness stood in the way, God accomplished by sending His own Son. At the cross, He bore the guilt of every failure to delight in God's law Himself, so that the very righteousness this law requires is fulfilled in those who walk by the Spirit.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> This delight is not a debt believers still owe, but a gift given to those <span class="tooltip">joined to Christ<span class="tooltiptext">United to Christ through faith and baptism, so that what is true of Him becomes true of those united to Him as well (Romans 6:5).</span></span>, the fruit of His own Spirit at work in them.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Notice whether God's Word feels like duty or delight.</em> Duty counts down the minutes; delight loses track of them. If your own time in God's Word feels mostly like a chore, name that gap honestly before God rather than hiding from Him.
</p>
<p>
<em>Delight shows itself in return, not in a single reading.</em> Delight held "day and night" is not one appointment kept each morning &#8212; that delight is a mind that comes back to God's Word again during the day: at a hard decision, at a temptation, at a sleepless hour. Meditation is repetition, not a single pass.
</p>
<p>
<em>A thin or inconsistent delight is not fixed by trying harder.</em> Paul himself delighted in God's law and still lost the fight to carry that delight into practice on his own strength <small>(cf. Romans 7:22-23)</small>. When you notice that same struggle, ask God instead &#8212; the same Spirit who produced this delight perfectly in Christ can give you that same delight too.
</p>
<p>
<em>Rest in this delight, not performing devotion.</em> The next time you doubt whether you love God's Word enough, remember: Christ bore the guilt of that very shortfall at the cross, and gives you His own delight as if you had lived that delight yourself &#8212; already complete, already given.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I have not delighted in Your Torah as I should. My time in Your Word is inconsistent, more duty than desire &#8212; I return only when convenient, not whenever the chance comes. Christ alone delighted in Your will without wavering, Your law already within His heart before that law was ever written on mine. At the cross, He bore the guilt of that very failure Himself. Forgive what is true of me for His sake, and give me His own delight by Your Spirit, not my own effort, so that Your Word planted in me bears fruit that does not wither.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Psalm 19:7 &#8212; <em>"The law of the LORD is perfect, reviving the soul."</em> David opens this verse with the same construct phrase, <em>torat YHWH</em>, used in Psalm 1:2 &#8212; matching this man's delight to David's own praise of that same law elsewhere.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Joshua 1:8 &#8212; <em>"This Book of the Law shall not depart from your mouth, but you shall meditate on it day and night, so that you may be careful to do according to all that is written in it."</em> Same verb (<span dir="rtl">הגה</span>) and the same phrase "day and night" &#8212; Psalm 1 applies to every reader a charge God first gave Joshua alone.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> Romans 7:22-23 &#8212; <em>"For I delight in the law of God, in my inner being, but I see in my members another law waging war against the law of my mind and making me captive to the law of sin that dwells in my members."</em> Paul's own confession: this verse's delight is genuinely present in a believer, yet not unbroken this side of glory.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> Psalm 40:7-8; Hebrews 10:5-9 &#8212; Hebrews' own quotation of this psalm has Christ's voice saying, "I have come to do your will, O God" (Hebrews 10:7); the psalm's own text has that same devotion one verse later: "I delight to do your will, O my God; your law is within my heart" (Psalm 40:8).</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Hebrews 4:8-11 &#8212; <em>"For if Joshua had given them rest, God would not have spoken of another day later on. So then, there remains a Sabbath rest for the people of God..."</em> Joshua's own conquest was real but incomplete &#8212; a greater rest, later identified with Christ, still remained.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">↩</a> Romans 8:3-4 &#8212; <em>"For God has done what the law, weakened by the flesh, could not do. By sending his own Son in the likeness of sinful flesh and for sin, he condemned sin in the flesh, so that the righteous requirement of the law might be fulfilled in us, who walk not according to the flesh but according to the Spirit."</em> The resolution to Paul's own struggle in Romans 7: God condemned sin in Christ's flesh at the cross, then produces by the Spirit what the law could only demand.</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 1:3",
    title: "Like a Tree Planted by Streams of Water",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Synthetic",
    conditions: ["spiritual dryness", "burnout", "spiritual doubt"],
    conditionAngle: "straining for fruit under your own strength, or doubting you're even alive to God during a dry season &#8212; asks Him to produce by His Spirit what effort cannot",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:3</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`He is like a tree planted by streams of water<br>that yields its fruit in its season,<br>and its leaf does not wither.<br>In all that he does, he prospers.<br><small>(ESV)</small>`],
      KJV: [`And he shall be like a tree planted by the rivers of water,<br>that bringeth forth his fruit in his season;<br>his leaf also shall not wither;<br>and whatsoever he doeth shall prosper.<br><small>(KJV)</small>`],
      NASB: [`He will be like a tree firmly planted by streams of water,<br>Which yields its fruit in its season<br>And its leaf does not wither;<br>And in whatever he does, he prospers.<br><small>(NASB)</small>`],
      NIV: [`That person is like a tree planted by streams of water,<br>which yields its fruit in season<br>and whose leaf does not wither&#8212;<br>whatever they do prospers.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">וְהָיָה כְּעֵץ שָׁתוּל עַל־פַּלְגֵי מָיִם אֲשֶׁר פִּרְיוֹ יִתֵּן בְּעִתּוֹ וְעָלֵהוּ לֹא־יִבּוֹל וְכֹל אֲשֶׁר־יַעֲשֶׂה יַצְלִיחַ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>He is</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְהָיָה</span>
            <span class="transliteration">(vehayah)</span>
        </span>
        <span class="definition-list">
            vav-consecutive perfect of <span dir="rtl">הָיָה</span> (hayah) &#8212; to be, to become, to happen
            <hr>
			Carries a resultative force: not a new scene, but the outcome of what verses 1 and 2 already describe. "And so he becomes."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 17:4, Deuteronomy 28:1-2
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>like a tree</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כְּעֵץ</span>
            <span class="transliteration">(ke'ets)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">עֵץ</span> (ets) &#8212; the ordinary word for a tree or its wood
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 1:11, Ezekiel 47:12
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>planted</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">שָׁתוּל</span>
            <span class="transliteration">(shatul)</span>
        </span>
        <span class="definition-list">
            Qal passive participle of <span dir="rtl">שָׁתַל</span> (shatal) &#8212; to transplant
            <hr>
			Not a tree that grew up wild and found water wherever chance allowed &#8212; one someone else dug up and set there on purpose.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Jeremiah 17:8, Ezekiel 17:22-23
        </small>
    </span>
</span>

<p>
The psalmist now pictures this same man &#8212; who refused in verse 1 and delighted in verse 2 &#8212; as a tree, planted. <span id="cite-1" class="cite-anchor">Jeremiah opens his own tree simile with these same three words: <em>vehayah ke'ets shatul</em>, "he shall be like a tree, planted."<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>
<hr>

<strong> by </strong>
<span class="tooltip">
    <strong>streams of water</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">פַּלְגֵי מָיִם</span>
            <span class="transliteration">(palgei mayim)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">פֶּלֶג</span> (peleg), from <span dir="rtl">פָּלַג</span> (palag) &#8212; to divide &#8212; names a channel or rill, specifically an irrigation canal, not a wild watercourse
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 30:25, Proverbs 21:1
        </small>
    </span>
</span>

<p>
An irrigation channel supplies water no matter the season &#8212; a wild streambed can run dry exactly when a drought makes water matter most. Whoever planted this tree also chose its water source &#8212; a naturally grown tree has no such guarantee.
</p>
<hr>

<strong> that its </strong>
<span class="tooltip">
    <strong>fruit</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">פִּרְיוֹ</span>
            <span class="transliteration">(piryo)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">פְּרִי</span> (peri) + 3ms suffix &#8212; produce, the yield a tree exists to give
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 1:11, Leviticus 19:23
        </small>
    </span>
</span>

<strong> gives </strong>
<span class="tooltip">
    <strong>in its season</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּעִתּוֹ</span>
            <span class="transliteration">(be'itto)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">עֵת</span> (et) + 3ms suffix &#8212; its appointed time
            <hr>
			Not fruit on demand, and not fruit constantly &#8212; fruit when its own season actually arrives.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Ecclesiastes 3:1, Leviticus 26:4
        </small>
    </span>
</span>

<p>
Not forced or hurried into being, the fruit simply arrives &#8212; the natural outcome of everything already arranged in advance.
</p>
<hr>

<strong> and its </strong>
<span class="tooltip">
    <strong>leaf</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עָלֵהוּ</span>
            <span class="transliteration">('alehu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">עָלֶה</span> (aleh) + 3ms suffix &#8212; foliage, leaf
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 64:6, Leviticus 26:36
        </small>
    </span>
</span>

<strong> does not </strong>
<span class="tooltip">
    <strong>wither</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִבּוֹל</span>
            <span class="transliteration">(yibbol)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">נָבֵל</span> (naval) &#8212; to sink down, fade, wither
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 64:6, Isaiah 40:7-8
        </small>
    </span>
</span>

<p>
Fruit is what the tree produces; the leaf shows whether the tree itself is still alive and well, even in a season that produces no fruit yet.
</p>
<hr>

<strong> In all that he </strong>
<span class="tooltip">
    <strong>does</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יַעֲשֶׂה</span>
            <span class="transliteration">(ya'aseh)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">עָשָׂה</span> (asah) &#8212; to do, to make
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 29:9, Joshua 1:8
        </small>
    </span>
</span>

<strong> he </strong>
<span class="tooltip">
    <strong>prospers</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יַצְלִיחַ</span>
            <span class="transliteration">(yatzliach)</span>
        </span>
        <span class="definition-list">
            Hiphil imperfect of <span dir="rtl">צָלַח</span> (tsalach) &#8212; to succeed, to advance
            <hr>
			Hiphil, not the plainer Qal the same root can take &#8212; the form used elsewhere for actively bringing about success. Here the Hiphil marks this as no accident: not prosperity that merely happens to him by chance, but success actively given to him.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 39:2-3
        </small>
    </span>
</span>

<p>
<span id="cite-2" class="cite-anchor">The pairing of both words &#8212; "does" and "prospers" &#8212; is a linguistic pattern within the same charge given to <span class="tooltip">Joshua<span class="tooltiptext">Moses' successor, who led Israel into the promised land and the conquest of Canaan (Joshua 1:1-2). God's charge to keep the Book of the Law in his mouth, meditating on that law day and night, was addressed to one leader &#8212; Psalm 1 opens that same charge to every reader.</span></span>: "so that you may be careful to do according to all that is written in it; for then you will make your way prosperous."<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
The psalmist already named what this man refuses and what he loves in verses 1 and 2. In verse 3 he shows what that refusal and love actually produce: a tree, deliberately planted, reliably watered, fruitful in season, never withering. The psalmist then restates the same truth plainly: whatever this man does succeeds.
</p>
<p>
In verse 1 this man avoided wickedness completely. In verse 2 he returned to God's law constantly. In verse 3 he now succeeds completely &#8212; not in some of what he does, but in everything he does. Whether total or constant, none of this is partial.
</p>
<p>
The psalmist will directly contrast this picture in verse 4: <em>&#8220;The wicked are not so, but are like chaff that the wind drives away.&#8221;</em> This tree has a real planting and a real water source; the wicked have neither &#8212; only wind.
</p>
<p>
Across verses 1 through 3, the psalmist completes one whole portrait: a man who refuses, a man who delights, and a man who prospers.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span class="tooltip">Jeremiah<span class="tooltiptext">A major prophet of Judah (c. 627&#8211;586 BC), called by God from his youth to warn a nation that had abandoned Him of the judgment coming through Babylon (Jeremiah 1:4-10). Traditionally credited with Lamentations, his mourning over Jerusalem's eventual fall. He also prophesied a new covenant God would one day write on His people's hearts, forgiving their sin &#8212; the same covenant the New Testament identifies as fulfilled in Christ (Jeremiah 31:31-34; Hebrews 8:6-13).</span></span> wrote this same simile &#8212; a tree, planted, fruitful, never withering &#8212; and did not live that picture out himself. <span id="cite-3" class="cite-anchor">His own words pictured leaves that stay green and fruit that never stops coming &#8212; yet his own ministry brought him prison and rejection, and a grief so deep he cursed the day he was born.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> Apart from Christ, God holds every reader to this verse as Law: total fruitfulness, total success &#8212; a standard no circumstance guarantees and no effort secures.
</p>
<p><em>The Tree of Life, Lost and Restored</em></p>
<p>
<span id="cite-4" class="cite-anchor">Eden itself held a tree of life, planted in a garden watered by a river flowing out of Eden.<sup class="ref"><a href="#ref-4">[4]</a></sup></span> <span id="cite-5" class="cite-anchor">That tree was lost to mankind at the Fall, guarded away by a cherub and a flaming sword.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>
<p>
<span id="cite-6" class="cite-anchor">Ezekiel later saw the tree of life promised again, multiplied and escalated: trees whose leaves never wither and whose fruit never fails, bearing fresh fruit every month, watered by a river flowing from God's own sanctuary, their leaves for healing.<sup class="ref"><a href="#ref-6">[6]</a></sup></span>
</p>
<p>
<span id="cite-7" class="cite-anchor">That river flows still, from the throne of God and of the Lamb.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> <span id="cite-8" class="cite-anchor">The tree of life stands again in the <span class="tooltip">new creation<span class="tooltiptext">The renewed heavens and earth John saw in his vision &#8212; "a new heaven and a new earth," where God dwells with His people and death is no more (Revelation 21:1-4). Not a discarded world replaced by another, but this one made whole: everything the Fall broke, undone.</span></span> &#8212; fruit every month, leaves for the healing of the nations, the very tree Eden lost, its access now secured forever by the Lamb who was slain, never to be guarded away again.<sup class="ref"><a href="#ref-8">[8]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>Fruit Comes from Abiding, Not Effort</em></p>
<p>
Christ alone is this tree. <span id="cite-9" class="cite-anchor">He always did what pleased His Father,<sup class="ref"><a href="#ref-9">[9]</a></sup></span> <span id="cite-10" class="cite-anchor">and could say His work was accomplished even before the cross<sup class="ref"><a href="#ref-10">[10]</a></sup></span> &#8212; the one man for whom this verse was never Law, because He never once fell short of its demand.
</p>
<p>
<span id="cite-11" class="cite-anchor">The fruit Psalm 1:3 promises was never produced by trying harder &#8212; that fruit comes only to those who remain joined to Christ, the way a branch remains joined to its vine: "I am the true vine... whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing."<sup class="ref"><a href="#ref-11">[11]</a></sup></span> Whatever <span class="tooltip">fruit<span class="tooltiptext">Not a literal harvest, but what a life joined to Christ actually produces: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control &#8212; what Paul calls "the fruit of the Spirit" (Galatians 5:22-23). The Spirit is its source, not the believer's own willpower alone &#8212; but the fight to "keep in step with the Spirit" (Galatians 5:25) is still real and active, not passive.</span></span> appears in a believer's life is not self-grown, but His life, flowing through them.
</p>
<p>
Eden's promise and Ezekiel's vision both came before their fulfillment in Christ. Believers wait the same way now: Christ has already finished their restoration, but they do not yet experience that restoration fully &#8212; that waits for their own death, or for His return when everything is raised and completed. <span id="cite-12" class="cite-anchor">Believers now carry only the firstfruits of the Spirit, groaning as they wait for the redemption of their own bodies.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> The Church already tastes God's kingdom now, in real fruit and real life &#8212; but the unceasing tree of Revelation 22 still waits for the resurrection.
</p>
<p>
In Christ, real prosperity is often hidden inside suffering, not visible as comfort or reward. <span id="cite-13" class="cite-anchor">This is the same pattern as the cross itself: a single grain of wheat has to fall into the ground and die before that grain can bear any fruit at all.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> Christ's own apparent defeat produced the greatest fruit there is &#8212; the salvation of the world. <span id="cite-14" class="cite-anchor">A believer persecuted for holding to God's Word can be genuinely prospering the whole time, even while the persecution looks like nothing but defeat.<sup class="ref"><a href="#ref-14">[14]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Ask where your fruit is actually coming from.</em> A tree doesn't bear fruit merely by trying harder &#8212; its fruit depends on who planted the tree and where its water comes from, and the same is true of you: real fruit still takes real effort, but its source is being joined to Christ, not your own willpower. If your effort leaves you anxious or quietly exhausted, that's usually a sign you're straining on your own strength instead of drawing on His strength, not evidence that you're doing well. When you notice that, stop straining and ask God instead to give you, by His Spirit, the same fruit He produced perfectly in Christ.
</p>
<p>
<em>A fruitless season doesn't mean you're spiritually dead.</em> Fruit is not the only sign of life &#8212; the leaf is too, staying green through a season with nothing yet to harvest. If you can't point to answered prayer, visible ministry, or a changed situation right now, ask instead: are you still opening God's Word? Still confessing your need to Him? Still trusting that He is at work even though you can't see that work yet? If the answer is yes, that's the leaf, still green. Don't stop &#8212; only a dead tree stops leafing out completely, and the fruit still comes in its own season.
</p>
<p>
<em>You were never meant to earn this on your own.</em> Even Jeremiah, who wrote this very picture, didn't live up to that picture &#8212; his own life brought him prison, rejection, and grief he never asked for. Christ alone earned that total fruitfulness and total success, and gives that fruitfulness &#8212; not to anyone who tries hard enough, but to everyone joined to Him, as if they had lived that fruitfulness themselves. That settles your standing before God without erasing the fruit He is still growing in you.
</p>
<p>
<em>What you have now is real, but not yet everything.</em> What God is producing in your life right now is genuine &#8212; not a lesser version of what is to come. But this fruit is still mixed with real sin and real struggle &#8212; not yet the complete, uninterrupted fruitfulness God has promised. This is only the firstfruits of what the Spirit is doing in you, not the finished harvest. When Christ returns, that struggle ends, and what is growing in you now will be complete and will never fail again.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I do not prosper in all that I do. Too often I strain for fruit under my own strength instead of resting in Yours, and in seasons with nothing to show, I doubt I am even still alive to You &#8212; forgetting that the leaf itself already proves otherwise. Christ alone is this tree: planted by Your streams, fruitful in its season, His leaf never withering, prospering in everything He did. At the cross, He Himself bore the guilt of my straining and doubting. Forgive what is true of me, and by Your Spirit produce in me the fruit I cannot force on my own &#8212; keep me trusting You even when there is nothing yet to show, until what You are growing in me is finally complete. Unlike the wicked, who have no root and no water of their own, keep me planted where You have placed me.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Jeremiah 17:8 &#8212; <em>"He is like a tree planted by water, that sends out its roots by the stream, and does not fear when heat comes, for its leaves remain green, and is not anxious in the year of drought, for it does not cease to bear fruit."</em> Opens with the identical Hebrew words <em>vehayah ke'ets shatul</em>, "he shall be like a tree, planted" &#8212; the same tree image, independently developed.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Joshua 1:8 &#8212; <em>"This Book of the Law shall not depart from your mouth, but you shall meditate on it day and night, so that you may be careful to do according to all that is written in it; for then you will make your way prosperous, and then you will have good success."</em> The same verse Psalm 1:2 already cites for "day and night" also contains both words paired here: <span dir="rtl">עָשָׂה</span> (asah) in "to do," and <span dir="rtl">צָלַח</span> (tsalach) in "you will make your way prosperous" &#8212; the charge and its promised outcome both echoed.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> Jeremiah 20:14-18 &#8212; <em>"Cursed be the day on which I was born... Why did I come out from the womb to see toil and sorrow, and spend my days in shame?"</em> The same prophet who pictured a tree with leaves that stay green and fruit that never stops coming (17:8) also wrote this lament. He was beaten and imprisoned (37:15-16), lowered into a mud-filled cistern (38:6), and his own townspeople plotted to kill him (11:19) &#8212; his own outward life did not match the image he wrote.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> Genesis 2:9-10 &#8212; <em>"The tree of life was in the midst of the garden... A river flowed out of Eden to water the garden."</em> The tree-planted-by-water image reaches back to Eden itself.</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Genesis 3:24 &#8212; <em>"He drove out the man, and at the east of the garden of Eden he placed the cherubim and a flaming sword that turned every way to guard the way to the tree of life."</em> Access to the tree of life was lost at the Fall, not merely relocated.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">↩</a> Ezekiel 47:12 &#8212; <em>"On the banks, on both sides of the river, there will grow all kinds of trees for food. Their leaves will not wither, nor their fruit fail, but they will bear fresh fruit every month, because the water for them flows from the sanctuary. Their fruit will be for food, and their leaves for healing."</em> A prophetic promise that the lost tree's blessing would be restored and multiplied.</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">↩</a> Revelation 22:1 &#8212; <em>"Then the angel showed me the river of the water of life, bright as crystal, flowing from the throne of God and of the Lamb."</em> Ezekiel's temple river is now explicitly sourced in God and the Lamb together.</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">↩</a> Revelation 22:2 &#8212; <em>"...on either side of the river, the tree of life with its twelve kinds of fruit, yielding its fruit each month. The leaves of the tree were for the healing of the nations."</em> Eden's lost tree, fully restored in the new creation.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">↩</a> John 8:29 &#8212; <em>"And he who sent me is with me. He has not left me alone, for I always do the things that are pleasing to him."</em> Christ's own testimony that He never once fell short of His Father's will.</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">↩</a> John 17:4 &#8212; <em>"I glorified you on earth, having accomplished the work that you gave me to do."</em> Spoken the night before the cross &#8212; Christ could already call His work finished.</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">↩</a> John 15:1, 5 &#8212; <em>"I am the true vine, and my Father is the vinedresser... I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing."</em> Christ applies the same fruit-bearing image to His followers directly, making abiding, not effort, the source of fruit.</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">↩</a> Romans 8:23 &#8212; <em>"We ourselves, who have the firstfruits of the Spirit, groan inwardly as we wait eagerly for adoption as sons, the redemption of our bodies."</em> The same firstfruits language applied to Christ's own resurrection (1 Corinthians 15:20, see Psalm 1:1) now describes what believers themselves carry now &#8212; a real but partial down payment, not yet the whole harvest.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">↩</a> John 12:24 &#8212; <em>"Truly, truly, I say to you, unless a grain of wheat falls into the earth and dies, it remains alone; but if it dies, it bears much fruit."</em> Christ's own principle: apparent loss, in His hands, produces real fruit.</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">↩</a> Martin Luther, <em>Luther's Works</em> (American Edition), 14:304: "Beware that prosperity is not understood as prosperity of the flesh. This prospering is hidden; it is so deep within the spirit that if you do not hold fast to it in faith, you might rather call it the greatest adversity&#8230; Thus God exalts His saints, that the height of misfortune becomes the height of prosperity."</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 1:4",
    title: "Like Chaff the Wind Drives Away",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Antithetic",
    conditions: ["self-reliance", "false security", "fear of judgment"],
    conditionAngle: "exposes false security built on your own strength, circumstances, or reputation as having no more root than chaff &#8212; and points to being planted in Christ instead, safe from the judgment to come.",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:4</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`The wicked are not so,<br>but are like chaff that the wind drives away.<br><small>(ESV)</small>`],
      KJV: [`The ungodly are not so:<br>but are like the chaff which the wind driveth away.<br><small>(KJV)</small>`],
      NASB: [`The wicked are not so,<br>But they are like chaff which the wind blows away.<br><small>(NASB)</small>`],
      NIV: [`Not so the wicked!<br>They are like chaff that the wind blows away.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">לֹא־כֵן הָרְשָׁעִים כִּי אִם־כַּמֹּץ אֲשֶׁר־תִּדְּפֶנּוּ רוּחַ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<strong>The wicked</strong>
<strong> are </strong>
<span class="tooltip">
    <strong>not so</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">לֹא כֵן</span>
            <span class="transliteration">(lo ken)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">לֹא</span> (lo) "not" + <span dir="rtl">כֵּן</span> (ken) "so, thus," itself from <span dir="rtl">כּוּן</span> (kun) &#8212; to be firm, established, set upright
            <hr>
			An idiom that negates an entire preceding statement at once, not a single word &#8212; the same construction used of Moses: "Not so, my servant Moses" (Numbers 12:7).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Numbers 12:7, 2 Samuel 20:21, Job 9:35
        </small>
    </span>
</span>

<hr>

<strong> but are like </strong>
<span class="tooltip">
    <strong>chaff</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כַּמֹּץ</span>
            <span class="transliteration">(kammots)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">מֹץ</span> (mots), from <span dir="rtl">מוּץ</span> (muts) &#8212; to shake, to sift. Names the light husk separated from grain in threshing &#8212; worthless once separated, kept for nothing.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Job 21:18, Psalm 35:5, Isaiah 17:13, Hosea 13:3
        </small>
    </span>
</span>

<hr>

<strong> that the </strong>
<span class="tooltip">
    <strong>wind</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רוּחַ</span>
            <span class="transliteration">(ruach)</span>
        </span>
        <span class="definition-list">
            The same word Scripture also uses for breath and for Spirit, depending on context &#8212; here the word names plainly ordinary wind, the one force chaff has no weight to resist.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 8:1, Exodus 10:13, Ecclesiastes 12:7
        </small>
    </span>
</span>

<strong> </strong>
<span class="tooltip">
    <strong>drives away</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תִּדְּפֶנּוּ</span>
            <span class="transliteration">(tiddefennu)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">נָדַף</span> (nadaph) &#8212; to drive away, scatter, chase &#8212; agreeing with the feminine <em>ruach</em>, with a pronoun suffix, translated literally as "drives the chaff away." The imperfect pictures continuing action: not one gust, but chaff endlessly at the mercy of whatever wind happens to blow.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Leviticus 26:36, Job 13:25, Isaiah 41:2
        </small>
    </span>
</span>
<strong>.</strong>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
Across verses 1 through 3, the psalmist built one whole portrait: a man who refuses, a man who delights, and a man who prospers. Now, in verse 4, he turns to the wicked and needs only a single verse: they have nothing of their own to describe, only what they lack by comparison.
</p>
<p>
"The wicked are not so" already says all there is to say about them; "they are like chaff" gives that emptiness a picture to be seen.
</p>
<p>
The wicked's emptiness is only visible against everything already said about the blessed man in verses 1 through 3 &#8212; verse 3's tree was planted on purpose and bore fruit in its season, but the wicked here have nothing of their own worth keeping: chaff is what threshing leaves behind once the grain itself is gone. The psalmist draws the same contrast again when the psalm closes in verse 6. But that verse names the righteous and the wicked side by side on its own &#8212; verse 6 doesn't need earlier verses the way verse 4 does.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, God holds every reader to this warning as Law: no root, no water &#8212; only wind, carrying them with no direction of their own. <span id="cite-1" class="cite-anchor">The very next verse names the verdict this brings: "the wicked will not stand in the judgment, nor sinners in the congregation of the righteous."<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>
<p><em>Israel Blown Away Like Chaff</em></p>
<p>
God gave this exact image to a real, historical people. <span id="cite-2" class="cite-anchor">Unfaithful <span class="tooltip">Israel<span class="tooltiptext">The northern kingdom, called by God through the prophet Hosea (8th century BC) to return from idolatry before its fall to Assyria in 722 BC. Hosea's own marriage to an unfaithful wife pictured Israel's unfaithfulness to God (Hosea 1:2-3); he also promised God would one day heal their apostasy and love them freely again (Hosea 14:4).</span></span> would be scattered "like the chaff that swirls from the threshing floor."<sup class="ref"><a href="#ref-2">[2]</a></sup></span> For centuries Israel <span class="tooltip">broke covenant<span class="tooltiptext">The Sinai covenant bound Israel to the LORD alone, promising blessing for obedience and curses &#8212; including being scattered among the nations &#8212; for persistent unfaithfulness (Deuteronomy 28:15, 64). Idolatry was the breach Hosea confronted for decades before that curse came due.</span></span> &#8212; then was carried off into real <span class="tooltip">exile<span class="tooltiptext">Assyria captured Samaria and deported Israel's population to Halah, the Habor river region, and the cities of the Medes (2 Kings 17:6) &#8212; a judgment 2 Kings itself attributes directly to Israel's persistent idolatry (2 Kings 17:7).</span></span> by a wind Israel could not resist, just as Psalm 1:4 warns. Israel's exile foreshadows the final, complete separation still to come.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>Christ's Winnowing Fork, and Being Gathered In</em></p>
<p>
<span id="cite-3" class="cite-anchor">Christ Himself finally executes this verse's judgment: "His winnowing fork is in his hand, and he will clear his threshing floor and gather his wheat into the barn, but the chaff he will burn with unquenchable fire."<sup class="ref"><a href="#ref-3">[3]</a></sup></span> What Psalm 1:4 pictures, Christ carries out &#8212; no longer poetry, but the actual last judgment.
</p>
<p>
<span id="cite-4" class="cite-anchor">This same separation appears in a different image, the one Psalm 1:3's own Fulfillment already introduced: "If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned."<sup class="ref"><a href="#ref-4">[4]</a></sup></span> Whoever does not abide meets the same end as the wicked: thrown away and burned like the branch, driven away and burned like the chaff.
</p>
<p>
<span id="cite-5" class="cite-anchor">But everyone joined to Christ is gathered in, not driven away: "you are no longer strangers and aliens, but you are fellow citizens with the saints and members of the household of God."<sup class="ref"><a href="#ref-5">[5]</a></sup></span> This answers Word Analysis's own word study directly &#8212; the wicked are "not established." God joins every believer to Christ, and that union is what makes a person established at last: no longer chaff at the mercy of the wind, but the very tree verse 3 already pictured, planted and rooted for good.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Ask what you're actually rooted in.</em> If your peace depends on your circumstances staying steady, your reputation holding up, or your own strength not running out, you have no more root than the chaff this verse pictures &#8212; nothing holding you in place once the wind comes. Ask God to plant you instead in ground the wind can't touch: your standing in Christ.
</p>
<p>
<em>Don't assume this verse is about someone else.</em> Reading "the wicked" can lead you to quietly picture people who are obviously far from God, while assuming the verse has nothing to say about you. But apart from Christ, every reader stands exactly where the wicked stand &#8212; no root, no water, only wind. Ask yourself honestly, today, before moving on to the next verse: where do you actually stand?
</p>
<p>
<em>You cannot escape this warning by trying harder.</em> Christ Himself carries out the very judgment this verse warns of &#8212; and He gathers everyone joined to Him in, not to burn them like chaff, but to keep them like wheat in His barn.
</p>
<p>
<em>You are not chaff waiting for the wind to come.</em> By joining you to Christ, God has already made you what verse 3 pictures &#8212; planted, rooted, and safe for good, not because you found your own ground, but because He planted you in ground of His own choosing.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, apart from Christ, I am exactly what this verse pictures &#8212; chaff with no root and no water of my own, driven wherever the wind blows. I have looked for stability where none exists: my circumstances, my reputation, my own strength. Christ alone never wavered like this; He is the tree already planted and rooted for good, and He is the One who gathers the wheat into His barn while the chaff is burned. Forgive what is true of me apart from Him, and do what I cannot do for myself: plant me in Christ, so that when the judgment comes, I stand among the righteous, not swept away with those who have no place there.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Psalm 1:5 &#8212; <em>"Therefore the wicked will not stand in the judgment, nor sinners in the congregation of the righteous."</em> The verse immediately following this one states in plain terms what "not so" and "like chaff" have already pictured.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Hosea 13:3 &#8212; <em>"Therefore they shall be like the morning mist or like the dew that goes early away, like the chaff that swirls from the threshing floor or like smoke from a window."</em> Spoken against Israel's own idolatry, centuries before their exile to Assyria.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> Matthew 3:12 &#8212; <em>"His winnowing fork is in his hand, and he will clear his threshing floor and gather his wheat into the barn, but the chaff he will burn with unquenchable fire."</em> John the Baptist's own description of Christ's coming judgment, using this same threshing-floor image.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> John 15:6 &#8212; <em>"If anyone does not abide in me, he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned."</em> The negative half of the same vine image Psalm 1:3's Fulfillment already cites positively (John 15:1, 5).</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Ephesians 2:19 &#8212; <em>"So then you are no longer strangers and aliens, but you are fellow citizens with the saints and members of the household of God."</em> Belonging secured through union with Christ, answering the wicked's own placelessness.</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 1:5",
    title: "The Wicked Will Not Stand in the Judgment",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Synonymous",
    conditions: ["fear of judgment", "self-righteousness", "insecurity about belonging"],
    conditionAngle: "confronts relying on your own record &#8212; the good done, the bad avoided &#8212; to hold up in judgment or earn a place among God's people, and points instead to Christ's judgment already borne and the belonging only He can give",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:5</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Therefore the wicked will not stand in the judgment,<br>nor sinners in the congregation of the righteous;<br><small>(ESV)</small>`],
      KJV: [`Therefore the ungodly shall not stand in the judgment,<br>nor sinners in the congregation of the righteous.<br><small>(KJV)</small>`],
      NASB: [`Therefore the wicked will not stand in the judgment,<br>Nor sinners in the assembly of the righteous.<br><small>(NASB)</small>`],
      NIV: [`Therefore the wicked will not stand in the judgment,<br>nor sinners in the assembly of the righteous.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">עַל־כֵּן לֹא־יָקֻמוּ רְשָׁעִים בַּמִּשְׁפָּט וְחַטָּאִים בַּעֲדַת צַדִּיקִים</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>Therefore</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עַל־כֵּן</span>
            <span class="transliteration">(al ken)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">עַל</span> (al) "upon" + <span dir="rtl">כֵּן</span> (ken) "so, thus" &#8212; a fixed idiom marking a conclusion drawn from what was just said: "therefore, for this reason."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 2:24
        </small>
    </span>
</span>

<hr>

<strong>the wicked will </strong>
<span class="tooltip">
    <strong>not stand</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">לֹא יָקֻמוּ</span>
            <span class="transliteration">(lo yaqumu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">לֹא</span> (lo) "not" + Qal imperfect of <span dir="rtl">קוּם</span> (qum) &#8212; to rise, stand, endure.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 24:3, Deuteronomy 19:15
        </small>
    </span>
</span>
<strong> in </strong>
<span class="tooltip">
    <strong>the judgment</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַּמִּשְׁפָּט</span>
            <span class="transliteration">(bammishpat)</span>
        </span>
        <span class="definition-list">
            From <span dir="rtl">שָׁפַט</span> (shaphat), "to judge" &#8212; <em>mishpat</em> names the formal act of judgment: a legal verdict rendered, not a private opinion.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 1:17, Psalm 9:7-8
        </small>
    </span>
</span>

<p>
In the judgment, the wicked have no case that holds together &#8212; nothing true or good to stand on.
</p>
<hr>

<strong>nor sinners in </strong>
<span class="tooltip">
    <strong>the congregation</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַּעֲדַת</span>
            <span class="transliteration">(ba'adat)</span>
        </span>
        <span class="definition-list">
            From the same root as <span dir="rtl">עֵד</span> (ed), "witness" &#8212; names not a crowd gathered by chance, but a people identified together by appointment.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 12:3, Numbers 16:2
        </small>
    </span>
</span>
<strong> of </strong>
<span class="tooltip">
    <strong>the righteous</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">צַדִּיקִים</span>
            <span class="transliteration">(tzaddikim)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">צָדַק</span> (tzadak) &#8212; righteous, just, one in right standing before God. NOT sinlessness: righteousness names covenant faithfulness, not moral perfection.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 15:6, Psalm 1:6, Habakkuk 2:4
        </small>
    </span>
</span>

<p>
"Sinners" is the same word used in verse 1. The congregation of the righteous names a people bound together by covenant, not just a place &#8212; the wicked and sinners do not belong to that congregation.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
In verse 5, the psalmist turns the wicked's rootlessness in verse 4 into a formal verdict: they will not stand, not in the judgment, not among a people bound together by covenant.
</p>
<p>
In verse 1, the blessed man refuses to join the wicked. In verse 5, the wicked are refused a place among the righteous.
</p>
<p>
The psalmist ends the psalm in verse 6 by naming the righteous and the wicked side by side once more, and shows why: the LORD Himself knows the way of the righteous.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, God holds every reader to this verse as Law: no one is found innocent in the judgment by their own record, and no one has a place in the congregation of the righteous by right. <span id="cite-1" class="cite-anchor">Psalm 130 asks the same question: "If you, O LORD, should mark iniquities, O Lord, who could stand?"<sup class="ref"><a href="#ref-1">[1]</a></sup></span> <span id="cite-2" class="cite-anchor">Paul answers the question directly: "every mouth may be stopped, and the whole world may be held accountable to God... by works of the law no human being will be justified in his sight."<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>
<p><em>Korah's Congregation, and a Place That Cannot Be Seized</em></p>
<p>
This warning played out once already, inside Israel's own camp. <span id="cite-3" class="cite-anchor"><span class="tooltip">Korah<span class="tooltiptext">A Levite who led a rebellion against Moses and Aaron's God-appointed leadership in the wilderness (Numbers 16), claiming his own holiness already gave him an equal place in the congregation.</span></span> and his followers rose up against Moses and Aaron, claiming, "All in the congregation are holy... why then do you exalt yourselves above the assembly of the LORD?"<sup class="ref"><a href="#ref-3">[3]</a></sup></span> <span id="cite-4" class="cite-anchor">The ground opened and swallowed them, and they "perished from the midst of the assembly."<sup class="ref"><a href="#ref-4">[4]</a></sup></span> A place in the congregation of the righteous was never Korah's to seize &#8212; and that place is not any reader's to seize either.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>Christ Takes the Judgment, and Opens the Congregation</em></p>
<p>
<span id="cite-5" class="cite-anchor">Christ is the reply to Psalm 130's question: "Who is to condemn? Christ Jesus is the one who died &#8212; more than that, who was raised &#8212; who is at the right hand of God, who indeed is interceding for us."<sup class="ref"><a href="#ref-5">[5]</a></sup></span> Christ already took the judgment in our place &#8212; everyone joined to Him is found innocent too, not by their own merit, but by His.
</p>
<p>
<span id="cite-6" class="cite-anchor">And the congregation Korah tried to seize, Christ gives freely: "you have come to... the assembly of the firstborn who are enrolled in heaven... and to the spirits of the righteous made perfect."<sup class="ref"><a href="#ref-6">[6]</a></sup></span> No one is admitted to that congregation by their own claim &#8212; only through Christ, the mediator who opens the congregation to them.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Notice when you're building a defense.</em> When you picture your own judgment, do you find yourself listing what you've done right, or explaining away what you did wrong? That instinct &#8212; presenting your own case &#8212; is exactly what this verse rules out. Stop building the defense; the case was already decided in Christ.
</p>
<p>
<em>Don't assume you belong because you've always been here.</em> Korah assumed his place among God's people was already secure &#8212; he was born into the calling, a Levite by birth. The same assumption is easy to make: that growing up in the church, or simply being a decent person, already secures a place among the righteous. Neither does. If you're not sure whether your peace comes from being near God's people or from being joined to Christ Himself, ask God to make your peace sure.
</p>
<p>
<em>Don't repeat Korah's mistake.</em> Korah didn't just claim a place for himself &#8212; he tried to seize that place by force, refusing to accept that belonging is God's to give, not his to take. Watch for the same instinct turned toward others: deciding on your own who does or doesn't belong among God's people, instead of trusting God to do that work.
</p>
<p>
<em>Rest in a verdict already given.</em> Christ already settled the judgment for you &#8212; your status before God does not shift with your good days or your bad ones. You are not waiting for a verdict &#8212; the verdict you already have does not change.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, apart from Christ, I have no case that holds together in the judgment, and no claim to a place in Your congregation. I have looked for security in my own record &#8212; in the good I have done, in the bad I have avoided &#8212; as if either could earn me what only Christ can give. I am tempted to think belonging is mine to claim rather than Yours to give. But Christ has already taken the judgment in my place, and He is the One who brings me into Your congregation. Forgive what is true of me on my own, and do what I cannot do for myself: join me to Christ, so that when judgment comes, I am found innocent in Him, not on my own record.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Psalm 130:3 &#8212; <em>"If you, O LORD, should mark iniquities, O Lord, who could stand?"</em> The same question this verse's declaration answers.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Romans 3:19-20 &#8212; <em>"every mouth may be stopped, and the whole world may be held accountable to God... by works of the law no human being will be justified in his sight."</em> Paul's own conclusion from the whole Law.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> Numbers 16:3 &#8212; <em>"All in the congregation are holy... why then do you exalt yourselves above the assembly of the LORD?"</em> Korah's own claim to a place in the congregation, made by demand rather than given.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> Numbers 16:31-33 &#8212; <em>"they perished from the midst of the assembly."</em> The judgment that followed Korah's claim.</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Romans 8:33-34 &#8212; <em>"Who is to condemn? Christ Jesus is the one who died &#8212; more than that, who was raised &#8212; who is at the right hand of God, who indeed is interceding for us."</em> Christ's own intercession, answering the question no one else could.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">↩</a> Hebrews 12:22-23 &#8212; <em>"you have come to... the assembly of the firstborn who are enrolled in heaven... and to the spirits of the righteous made perfect."</em> The congregation believers are brought into through Christ.</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 1:6",
    title: "The LORD Knows the Way of the Righteous",
    image: "lyre.png",
    genre: "Wisdom",
    parallelism: "Antithetic",
    conditions: ["assurance of salvation", "self-examination", "judging others' faith"],
    conditionAngle: "searching your own life for certainty about where you stand with God, or judging someone else's &#8212; points to Christ as the one whose way God knows and secures, and asks to be joined to Him instead of relying on your own reasoning",
    text: `
      <div class="verse-row">
        <div class="verse-num">1:6</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`For the LORD knows the way of the righteous,<br>but the way of the wicked will perish.<br><small>(ESV)</small>`],
      KJV: [`For the LORD knoweth the way of the righteous:<br>but the way of the ungodly shall perish.<br><small>(KJV)</small>`],
      NASB: [`For the LORD knows the way of the righteous,<br>But the way of the wicked will perish.<br><small>(NASB)</small>`],
      NIV: [`For the LORD watches over the way of the righteous,<br>but the way of the wicked leads to destruction.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים וְדֶרֶךְ רְשָׁעִים תֹּאבֵד</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>For</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כִּי</span>
            <span class="transliteration">(ki)</span>
        </span>
        <span class="definition-list">
            A causal conjunction &#8212; "because, for." Grounds what verse 5 just declared: why the wicked have no place in the judgment, and sinners none in the congregation of the righteous.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 37:9
        </small>
    </span>
</span>

<strong> the </strong>
<span class="tooltip">
    <strong>LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God &#8212; I AM / He Who Is.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>knows</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יוֹדֵעַ</span>
            <span class="transliteration">(yodea)</span>
        </span>
        <span class="definition-list">
            Qal participle of <span dir="rtl">יָדַע</span> (yada) &#8212; a continual, settled state, not a single, completed action.
            <hr>
            More than information: the same relational sense appears in Amos 3:2, where God says of Israel alone, "You only have I known of all the families of the earth" &#8212; election and care, not mere awareness.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 18:19, Amos 3:2, Psalm 37:18
        </small>
    </span>
</span>

<hr>

<span class="tooltip">
    <strong>the way</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">דֶּרֶךְ</span>
            <span class="transliteration">(derekh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">דֶּרֶךְ</span> (derekh), from <span dir="rtl">דָּרַךְ</span> (darakh) &#8212; to tread. One of the most common words in the Old Testament, over 700 occurrences.
            <hr>
            A common Wisdom-literature metaphor for one's manner of living &#8212; the image itself is ground worn down by repeated walking, not a literal road.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:1, Deuteronomy 30:15-19
        </small>
    </span>
</span>

<strong> of the </strong>
<span class="tooltip">
    <strong>righteous</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">צַדִּיקִים</span>
            <span class="transliteration">(tzaddikim)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">צָדַק</span> (tzadak) &#8212; righteous, just, one in right standing before God. NOT sinlessness: righteousness names covenant faithfulness, not moral perfection.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 15:6, Psalm 1:5, Habakkuk 2:4
        </small>
    </span>
</span>

<hr>

<strong>but the </strong>
<span class="tooltip">
    <strong>way</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְדֶרֶךְ</span>
            <span class="transliteration">(vederekh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">וְ</span> (and) + <span dir="rtl">דֶרֶךְ</span> (derekh) &#8212; the identical word just used of the righteous, now applied to the wicked.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:1, Psalm 1:4
        </small>
    </span>
</span>

<strong> of the </strong>
<span class="tooltip">
    <strong>wicked</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רְשָׁעִים</span>
            <span class="transliteration">(resha'im)</span>
        </span>
        <span class="definition-list">
            plural of <span dir="rtl">רָשָׁע</span> (rasha) &#8212; the guilty one, under judgment. The direct opposite of tzaddik.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:1, Psalm 5:12
        </small>
    </span>
</span>

<strong> will </strong>
<span class="tooltip">
    <strong>perish</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תֹּאבֵד</span>
            <span class="transliteration">(tovedh)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">אָבַד</span> (avad) &#8212; properly, to wander off and lose oneself; by extension, to perish. The imperfect pictures an ongoing trajectory, not a single event.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 8:19-20, Psalm 37:20
        </small>
    </span>
</span>

<p>
The wicked are already guilty, and their way is unfolding into ruin.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
The psalmist never explains, back in verse 1, why the righteous man flourishes. <span id="cite-1" class="cite-anchor">Only at the very end of the psalm does the psalmist explain: the LORD <span class="tooltip">knows<span class="tooltiptext">Hebrew <span class="hebrew-text" dir="rtl">יָדַע</span> (yada) &#8212; more than information; the same relational sense is used of God's covenant people in Amos 3:2, "You only have I known of all the families of the earth" &#8212; election and care, not mere awareness.</span></span> the righteous man's way.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p>
Throughout this psalm, <span id="cite-2" class="cite-anchor">"the way" has never named mere behavior; the word names the whole direction of a life &#8212; what a person trusts and obeys.<sup class="ref"><a href="#ref-2">[2]</a></sup></span> The wicked's way begins with their own counsel, in place of God's instruction (verse 1); the righteous man's way begins with delight in God's law, meditated on day and night (verse 2). One way trusts human judgment; the other trusts God's own word. The psalmist uses the word "way" in the psalm's opening verse to name the path of sinners, and again in its closing verse to name the righteous man's own path instead.
</p>

<p>
The psalmist also explains what makes verses 4 and 5 true: this same knowing is why the righteous man endures. The wicked's way receives no such knowing &#8212; only a fate, stated plainly: perishing.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, every reader's own way is the wicked's way, which perishes &#8212; not the righteous man's way, which the LORD knows. <span id="cite-3" class="cite-anchor">Paul states the same verdict plainly: "None is righteous, no, not one... no one seeks for God. All have turned aside."<sup class="ref"><a href="#ref-3">[3]</a></sup></span> Everyone has, at some point, followed their own counsel rather than God's instruction (verse 1), failed to delight in His law (verse 2), and fallen short of the righteous man's steady prosperity (verse 3).
</p>

<p><em>Known by Faith, Not by Sight</em></p>

<p>
<span id="cite-4" class="cite-anchor">God alone knows <span class="tooltip">the righteous man's way<span class="tooltiptext">Not mere behavior, but the whole direction of a life &#8212; delight in God's law, meditated on day and night (verse 2). 'Righteous' means right standing before God through covenant faithfulness, not moral perfection.</span></span> with certainty &#8212; "man looks on the outward appearance, but the LORD looks on the heart." Real fruit can be seen in that life: prayer, delight in God's Word, a changed direction. But even that fruit cannot settle who truly stands right with God, and the righteous man cannot reason his way to certainty about his own standing either; only <span class="tooltip">faith<span class="tooltiptext">Faith (Hebrew: emunah אֱמוּנָה; Greek: pistis πίστις) &#8212; trust, reliance, and confidence in God. Not intellectual agreement alone, but clinging to God's promises and taking refuge in His mercy. Faith is the instrument by which righteousness is received, not earned &#8212; "Abraham believed God, and it was counted to him as righteousness" (Genesis 15:6). Faith is itself a gift, not a work (Ephesians 2:8-9).</span></span> grasps what sight and reason cannot.<sup class="ref"><a href="#ref-4">[4]</a></sup></span> Judging only by what can be seen or reasoned out, people will misjudge who is righteous &#8212; and may reject the very one God calls righteous.
</p>

<p>
In Christ, God declared this directly: <span id="cite-5" class="cite-anchor">a voice from heaven called Him "my beloved Son, with whom I am well pleased."<sup class="ref"><a href="#ref-5">[5]</a></sup></span> Yet by outward sight alone, nothing marked Him as righteous &#8212; <span id="cite-6" class="cite-anchor">"he had no form or majesty that we should look at him, and no beauty that we should desire him. He was despised and rejected by men... and we esteemed him not."<sup class="ref"><a href="#ref-6">[6]</a></sup></span> The world crucified Him instead. <span id="cite-7" class="cite-anchor">God raised Him up, "because it was not possible for him to be held by it [death]"<sup class="ref"><a href="#ref-7">[7]</a></sup></span> &#8212; the one way that could never perish.
</p>

<p>
He is the righteous man this verse names. Believers <span class="tooltip">joined to Christ<span class="tooltiptext">United to Christ through faith and baptism, so that what is true of Him becomes true of those united to Him as well (Romans 6:5).</span></span> share His way &#8212; known by the LORD, and secure forever.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Stop searching yourself for proof.</em> Replaying good days and explaining away bad ones is tempting. But reasoning can't give you certainty about your own standing before God. Christ alone is the righteous man the LORD knows and calls secure &#8212; and if you are joined to Him, His way becomes yours too, as if you had walked that way yourself.
</p>
<p>
<em>Don't judge someone else's way by what you can see.</em> A plain, ordinary life isn't necessarily far from God, and an impressive one isn't automatically secure &#8212; only the LORD knows a person's way with certainty, not you. Caring about someone's way isn't wrong; presuming you already know their standing before God is. Leave that to God, and keep loving the person in front of you.
</p>
<p>
<em>Ask about your direction, not just today.</em> The real question isn't whether today was a good day or a bad one, but which way you are actually walking. The wicked's way doesn't end in one dramatic collapse, but wanders off gradually, a little at a time. Don't wait for a bigger reckoning to turn back &#8212; turn toward God's law and away from your own counsel today.
</p>
<p>
<em>Doing good works is not the same as being known by Him.</em> Good works are not just good deeds &#8212; they flow from already being known by God, through faith in Christ. The wicked can do outwardly good deeds too, but apart from that same union with Christ, their deeds are not good works; their way still perishes regardless. If you are joined to Christ, God already <span class="tooltip">knows<span class="tooltiptext">Hebrew <span class="hebrew-text" dir="rtl">יָדַע</span> (yada) &#8212; more than information; the same relational sense is used of God's covenant people in Amos 3:2, "You only have I known of all the families of the earth" &#8212; election and care, not mere awareness.</span></span> you and calls you secure &#8212; bring every doubt about that to Him honestly, and rest in what He has already declared true of you in His Son.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, apart from Christ, I am guilty, and my own way is unfolding into ruin. I search my own life for proof that I belong to You, replaying good days and explaining away bad ones, as if I could settle by my own reasoning what only You can know. Christ alone is the righteous man this verse names: Your beloved Son, whose way You know and secure &#8212; yet despised by the world, and crucified anyway. You raised Him, because death could not hold Him. At the cross, He bore the guilt of my own way, unfolding into ruin. Forgive me for searching myself instead of trusting You, and do what I cannot do for myself: join me to Christ, so that my way becomes His, and You know me as You know Him &#8212; secure now and forever.
</p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Psalm 37:18 &#8212; "The LORD knows the days of the blameless, and their heritage will remain forever." Same root (יָדַע, yada) and grammatical form (Qal participle) as this verse's own "knows." Keil and Delitzsch describe this kind of "knowing" as <em>nosse cum affectu et effectu</em> &#8212; knowledge "with affection and effect," a living, committed relationship rather than bare cognition, which is why this knowing secures its object's outcome rather than merely observing that outcome.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 1:6: "Not simply the behavior of these two types of people, but a particular disposition toward God and theology. The wicked hold God's Word in contempt and utter disregard. The righteous order their lives and view the world according to God's Word and wisdom."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Romans 3:10-12 &#8212; Paul's own verdict that no one, left to himself, is righteous.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> 1 Samuel 16:7 &#8212; "man looks on the outward appearance, but the LORD looks on the heart." Martin Luther, commentary on Psalm 1:6, from his second lecture series on the Psalms (Wittenberg, 1519): "not of sense, nor of reason, but of faith only; even of that faith that sees in darkness, and beholds things that are invisible." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text. Cf. 2 Corinthians 5:7 &#8212; "for we walk by faith, not by sight."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Matthew 3:17 &#8212; the Father's own declaration at Christ's baptism.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Isaiah 53:2-3 &#8212; the Suffering Servant, having no outward glory to commend Him, despised and rejected by men.</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Acts 2:24 &#8212; Peter's Pentecost sermon, on Christ's resurrection.</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
</details>
`
    },

	/* --- PSALM 2 --- */
{   label: "Psalm 2:1",
    title: "The Nations Rage in Vain",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["self-reliance", "persecution", "delaying repentance", "intercession for others"],
    conditionAngle: "names the quiet rebellion of resisting God's authority, delaying surrender to Him, or interceding for someone who still resists Him &#8212; and points to Christ, the King all rebellion ultimately fails against, calling you and those you pray for to take refuge in Him now.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:1</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Why do the nations rage<br>and the peoples plot in vain?<br><small>(ESV)</small>`],
      KJV: [`Why do the heathen rage,<br>and the people imagine a vain thing?<br><small>(KJV)</small>`],
      NASB: [`Why are the nations in an uproar<br>And the peoples devising a vain thing?<br><small>(NASB)</small>`],
      NIV: [`Why do the nations conspire<br>and the peoples plot in vain?<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">לָמָּה רָגְשׁוּ גוֹיִם וּלְאֻמִּים יֶהְגּוּ־רִיק</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>Why</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">לָמָּה</span>
            <span class="transliteration">(lammah)</span>
        </span>
        <span class="definition-list">
            Interrogative particle &#8212; "why, for what reason."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 22:1
        </small>
    </span>
</span>

<strong> do the </strong>
<span class="tooltip">
    <strong>nations</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">גוֹיִם</span>
            <span class="transliteration">(goyim)</span>
        </span>
        <span class="definition-list">
            Plural of <span dir="rtl">גּוֹי</span> (goy) &#8212; the standard term for the Gentile nations, the peoples outside Israel.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 12:2
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>rage</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רָגְשׁוּ</span>
            <span class="transliteration">(ragshu)</span>
        </span>
        <span class="definition-list">
            Qal perfect of <span dir="rtl">רָגַשׁ</span> (ragash) &#8212; to be in tumult, to throng in noisy commotion. Though grammatically perfect, Hebrew poetry commonly uses this form for a vivid present rather than a completed past action &#8212; every major translation renders the verb as ongoing, present-tense rage.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: nowhere else &#8212; this is the word&#8217;s only appearance in the Hebrew Bible
        </small>
    </span>
</span>

<p>
The question is rhetorical &#8212; the psalmist is not asking for information, but registering astonishment at how futile this rage really is.
</p>

<hr>

<strong>and the </strong>
<span class="tooltip">
    <strong>peoples</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וּלְאֻמִּים</span>
            <span class="transliteration">(u'le'ummim)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">וְ</span> (and) + plural of <span dir="rtl">לְאֹם</span> (le'om) &#8212; a poetic synonym for "nations," paired with goyim in classic Hebrew synonymous parallelism, not naming a second group.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 25:23
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>plot</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יֶהְגּוּ</span>
            <span class="transliteration">(yehgu)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">הָגָה</span> (hagah) &#8212; the identical root Psalm 1:2 uses for the righteous man's meditation on God's Law: there, a settled murmuring return to His word; here, that same restless muttering turned toward rebellion instead.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 1:2
        </small>
    </span>
</span>

<strong> in </strong>
<span class="tooltip">
    <strong>vain</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רִיק</span>
            <span class="transliteration">(riq)</span>
        </span>
        <span class="definition-list">
            Emptiness, vanity &#8212; that which is hollow and worthless, without substance or result.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 49:4
        </small>
    </span>
</span>

<p>
Their plotting itself is named empty.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
The psalmist opened Psalm 1 by describing a single blessed man who refuses the counsel of the wicked, the way of sinners, the seat of scoffers. In Psalm 2 he opens instead with a question &#8212; not one man, but whole nations and peoples, in open rage. The shift in scale, from one life to the whole world, marks the difference between these two psalms from their very first verse.
</p>

<p>
<span id="cite-1" class="cite-anchor">The same word &#8212; <span class="tooltip"><em>hagah</em><span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">יֶהְגּוּ</span><span class="transliteration">(yehgu)</span></span><span class="definition-list">Qal imperfect of <span dir="rtl">הָגָה</span> (hagah) &#8212; properly, to murmur, mutter, or growl, an internal, repeated sound, not a single utterance.</span><span class="tt-divider"></span><small class="references">Biblical Usage: Isaiah 31:4, Isaiah 38:14</small></span></span> &#8212; describes the righteous man's meditation on God's Law in Psalm 1:2, and the nations' plotting here.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p>
The psalmist gives no explanation here for their rage. Later in the psalm, God responds with an action instead: He sets His own King on Zion despite their rebellion.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span id="cite-2" class="cite-anchor">Apart from Christ, every reader belongs among these raging nations &#8212; hostile to God's rule, unable to submit. This is not a result of upbringing or circumstance; every person is sinful from conception and already stands under God's wrath before ever choosing to rebel.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
<span id="cite-3" class="cite-anchor">The New Testament names David as this psalm's author, and Scripture shows him living out exactly this kind of rage: when he was anointed king over all Israel, the Philistines went up against him almost immediately &#8212; nations raging against God's chosen king.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>

<p><em>The Nations Gather Against God's Anointed</em></p>

<p>
But this rage against God's anointed king reached beyond any single human coronation. The New Testament identifies Jesus as the King this rage ultimately opposed.
</p>

<p>
<span id="cite-4" class="cite-anchor">In Acts 4, when Peter and John were threatened by the Jewish council, the believers prayed this verse back to God, quoting Psalm 2:1 word for word &#8212; &#8220;Why did the Gentiles rage, and the peoples plot in vain?&#8221; &#8212; then named the fulfillment directly: Herod, Pontius Pilate, the Gentiles, and the peoples of Israel had all gathered together against Jesus, God&#8217;s own anointed Servant.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>

<p>
<span id="cite-5" class="cite-anchor">In Hebrew poetry, &#8220;nations&#8221; and &#8220;peoples&#8221; are one idea said twice, not two separate groups. Here, in the gathering against Jesus, that changes: the two words point to two really distinct groups instead &#8212; the Gentile soldiers, raging blindly, not realizing who they were crucifying, and Israel&#8217;s own leaders, plotting deliberately against Him.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Look for your own quiet rebellion, not just the world&#8217;s loud one.</em> Nations and rulers aren&#8217;t the only ones who rage against God&#8217;s rule &#8212; you resist Him too, just more quietly: a command you brush aside, an authority you resent, a plan you&#8217;d rather run yourself. Repent, and submit to His rule instead.
</p>
<p>
<em>Don&#8217;t be surprised when the world opposes Christ &#8212; or you.</em> This rage against God&#8217;s Anointed didn&#8217;t end at the cross. <span id="cite-6" class="cite-anchor">Jesus told His followers to expect the same opposition: &#8220;If they persecuted me, they will also persecute you.&#8221;<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">The believers who prayed this verse back to God lived out exactly that &#8212; they were themselves being threatened when they did.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> This psalm names this opposition centuries in advance.
</p>
<p>
<em>Rebellion against God, however deliberate, comes to nothing.</em> This verse already names their plotting as empty &#8212; doomed to fail no matter how deliberate. <span id="cite-8" class="cite-anchor">Even the plot Herod, Pilate, and Israel&#8217;s own leaders carried out against Jesus was already part of God's own plan, <span class="tooltip">predestined<span class="tooltiptext"><span class="hebrew-row">&#960;&#961;&#959;&#974;&#961;&#953;&#963;&#949;&#957; (proōrisen)</span><span class="definition-list">Greek, aorist active of &#960;&#961;&#959;&#959;&#961;&#943;&#950;&#969; (proorizō) &#8212; to determine or decide beforehand, to mark out in advance.</span><span class="tt-divider"></span><small class="references">Biblical Usage: Romans 8:29-30; Ephesians 1:5, 11</small></span></span> to take place.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> Any plan to stop God&#8217;s purposes, no matter how organized or powerful, comes to nothing &#8212; just as their plot against Jesus did.
</p>
<p>
<em>Submit to the King now, rather than joining the rebellion.</em> Later in the psalm, the warning comes first: <span id="cite-9" class="cite-anchor">&#8220;his wrath is quickly kindled,&#8221; and to delay is to risk perishing.<sup class="ref"><a href="#ref-9">[9]</a></sup></span> Then comes the actual invitation: <span id="cite-10" class="cite-anchor">&#8220;Blessed are all who take refuge in him.&#8221;<sup class="ref"><a href="#ref-10">[10]</a></sup></span> Bow to Him today, and that blessing is yours.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, apart from Christ, I belong among the nations who rage against Your rule &#8212; not with open rage, but quietly: a command I brush aside, an authority I resent, a plan I insist on running myself. My own plotting is empty, worthless, doomed to fail, no matter how deliberate. Christ is the King this rage ultimately opposed &#8212; the world gathered against Him too, some blindly, not knowing who they crucified, others deliberately plotting against Him. But You exalted Him despite their rebellion, because nothing could stop Your plan. At the cross, He bore the guilt of my own quiet rebellion. Forgive me for resisting Your rule, and do what I cannot do for myself: join me to Christ &#8212; and bring everyone who still rages against You to take refuge in Him too, before they perish in their rebellion.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Ellicott's Commentary for English Readers, on Psalm 2:1: "Imagine.&#8212;Better, meditate, or plan. Literally, as in Psalm 1:2, only here in bad sense, mutter, referring to the whispered treasons passing to and fro among the nations."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Romans 8:7 (ESV): "For the mind that is set on the flesh is hostile to God, for it does not submit to God's law; indeed, it cannot." Cf. Ephesians 2:3 (ESV): "...and were by nature children of wrath, like the rest of mankind." Cf. Psalm 51:5 (ESV): "Behold, I was brought forth in iniquity, and in sin did my mother conceive me."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> 2 Samuel 5:17 (ESV): "When the Philistines heard that David had been anointed king over Israel, all the Philistines went up to search for David." Cf. Benson Commentary on Psalm 2:1: the nations bordering Judea "raged against him, when exalted to the throne of Judah and Israel."</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Acts 4:25-28 (ESV): "[Sovereign Lord,] who through the mouth of our father David, your servant, said by the Holy Spirit, 'Why did the Gentiles rage, and the peoples plot in vain? The kings of the earth set themselves, and the rulers were gathered together, against the Lord and against his Anointed'&#8212;for truly in this city there were gathered together against your holy servant Jesus, whom you anointed, both Herod and Pontius Pilate, along with the Gentiles and the peoples of Israel, to do whatever your hand and your plan had predestined to take place."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2:1-2, from his second lecture series on the Psalms (<em>Operationes in Psalmos</em>, Wittenberg, 1519-21), trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>: "in this passage therefore heathen and people are kept manifestly distinct" &#8212; the heathen/nations as the Gentile soldiers ("as irrational beasts&#8230;they knew not what they did"), the peoples as Israel's councils ("prated and conferred in their councils together"). Cf. Luke 23:34 (ESV): "Father, forgive them, for they know not what they do."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> John 15:20 (ESV): "Remember the word that I said to you: &#8216;A servant is not greater than his master.&#8217; If they persecuted me, they will also persecute you. If they kept my word, they will also keep yours."</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Acts 4:23, 29-31 (ESV) &#8212; after Peter and John were released and reported their threatening by the council (v.23), the believers together prayed the words quoted in full at [4] above, asking God for boldness despite that same threat (v.29-31).</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Acts 4:28 (ESV) &#8212; see [4] above for the full quotation in context.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> Psalm 2:12 (ESV): "Kiss the Son, lest he be angry, and you perish in the way, for his wrath is quickly kindled. Blessed are all who take refuge in him."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Psalm 2:12 &#8212; see [9] above for the full quotation.</li>
  </ol>
</div>
</details>
`
    },

{   label: "Psalm 2:2",
    title: "Against the LORD and His Anointed",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["self-reliance", "repeated failure", "need for forgiveness"],
    conditionAngle: "names the quiet, deliberate ways you set up your own authority over money, people, and time &#8212; and points to Christ, who bore that same calculated rebellion at the cross and prays forgiveness over you every time you fail again.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:2</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`The kings of the earth set themselves,<br>and the rulers take counsel together,<br>against the LORD and against his Anointed, saying,<br><small>(ESV)</small>`],
      KJV: [`The kings of the earth set themselves,<br>and the rulers take counsel together,<br>against the LORD, and against his anointed, saying,<br><small>(KJV)</small>`],
      NASB: [`The kings of the earth take their stand<br>And the rulers take counsel together<br>Against the LORD and against His Anointed, saying,<br><small>(NASB)</small>`],
      NIV: [`The kings of the earth rise up<br>and the rulers band together<br>against the LORD and against his anointed, saying,<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">יִתְיַצְּבוּ מַלְכֵי־אֶרֶץ וְרוֹזְנִים נוֹסְדוּ־יָחַד עַל־יְהוָה וְעַל־מְשִׁיחוֹ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<strong>The </strong>
<span class="tooltip">
    <strong>kings</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">מַלְכֵי</span>
            <span class="transliteration">(malkhei)</span>
        </span>
        <span class="definition-list">
            Construct plural of <span dir="rtl">מֶלֶךְ</span> (melekh) &#8212; a sovereign ruler with authority over a people; from the root <span dir="rtl">מָלַךְ</span> (malakh), "to reign."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 17:6
        </small>
    </span>
</span>

<strong> of the earth </strong>
<span class="tooltip">
    <strong>set themselves</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִתְיַצְּבוּ</span>
            <span class="transliteration">(yityatzevu)</span>
        </span>
        <span class="definition-list">
            Hitpael imperfect of <span dir="rtl">יָצַב</span> (yatsav) &#8212; to take one's stand, station oneself; the Hitpael's reflexive force pictures them planting themselves in place, of their own will.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 14:13
        </small>
    </span>
</span>

<hr>

<strong>and the </strong>
<span class="tooltip">
    <strong>rulers</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רוֹזְנִים</span>
            <span class="transliteration">(rozenim)</span>
        </span>
        <span class="definition-list">
            Participle of <span dir="rtl">רָזַן</span> (razan) &#8212; "to be weighty, judicious"; used substantively for those who hold authority and command respect.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 8:15
        </small>
    </span>
</span>

<strong> </strong>
<span class="tooltip">
    <strong>take counsel together</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">נוֹסְדוּ</span>
            <span class="transliteration">(nosdu)</span>
        </span>
        <span class="definition-list">
            Niphal perfect of <span dir="rtl">יָסַד</span> (yasad) &#8212; literally "to found, establish"; of people, the Brown-Driver-Briggs Hebrew lexicon glosses the Niphal "sit in conclave" &#8212; fixed together, conspiring on one plan.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 31:13
        </small>
    </span>
</span>

<hr>

<strong>against the </strong>
<span class="tooltip">
    <strong>LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God &#8212; I AM / He Who Is.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>

<strong> and against his </strong>
<span class="tooltip">
    <strong>Anointed</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">מְשִׁיחוֹ</span>
            <span class="transliteration">(meshicho)</span>
        </span>
        <span class="definition-list">
            "His anointed one" &#8212; one consecrated by having oil poured on his head; construct form of <span dir="rtl">מָשִׁיחַ</span> (mashiach) plus a third-person suffix, from <span dir="rtl">מָשַׁח</span> (mashach), "to anoint." The root behind the title "Messiah," translated into Greek as Χριστός (Christos), "Christ."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 1 Samuel 16:13; 1 Samuel 24:6
        </small>
    </span>
</span>

<strong>, saying,</strong>

<p>
Their rebellion has two targets: the LORD Himself, and the king He has anointed. English supplies "saying" to introduce their words in verse 3 &#8212; the word has no Hebrew original here.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
The psalmist named the rebellion in general terms in verse 1 &#8212; nations, peoples &#8212; before narrowing here to its actual leaders: kings, not an anonymous crowd. The kings set themselves against the LORD and His anointed king, entirely by their own will; the rulers meet and settle on one plan against them &#8212; this rebellion is both a stand they chose and a plan they settled together. <span id="cite-1" class="cite-anchor">These kings and rulers hold real authority only by God's own permission.<sup class="ref"><a href="#ref-1">[1]</a></sup></span> Their rebellion turns that authority against Him.
</p>

<p>
<span id="cite-2" class="cite-anchor">To rise against God's own anointed king is to rise against God Himself.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
So far the psalmist has only described their rebellion. Now, in verse 3, their own voice breaks through: "Let us burst their bonds apart and cast away their cords from us."
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, every reader does what these kings and rulers do, only quieter &#8212; following their own judgment, not God's Word, in how they spend their money, treat other people, and use their time.
</p>

<p>
<span id="cite-3" class="cite-anchor">David faced this exact opposition once already, in his own lifetime: when the Ammonites turned against him, they hired kings and rulers from the surrounding nations to join them against God's own anointed king. David's forces defeated the whole coalition, and the kings who had fought alongside the Ammonites made peace and submitted to Israel instead.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>

<p>
<span id="cite-4" class="cite-anchor">Centuries later, Jesus told a parable: He is the nobleman who goes away to receive a kingdom, then returns to reign; His own citizens reject Him, sending a delegation after Him &#8212; "We do not want this man to reign over us."<sup class="ref"><a href="#ref-4">[4]</a></sup></span> What the reader does quietly, those citizens said openly.
</p>

<p><em>Herod and Pilate: Enemies United Against God's Anointed</em></p>

<p>
<span id="cite-5" class="cite-anchor">Herod, a king, and Pontius Pilate, a Roman governor, had been enemies &#8212; until the day of Christ's trial, when they became friends, united by nothing but their shared opposition to Jesus.<sup class="ref"><a href="#ref-5">[5]</a></sup></span> <span id="cite-6" class="cite-anchor"><span class="tooltip">The early church<span class="tooltiptext">The first generation of Christians, in the years just after Christ's resurrection and Pentecost &#8212; including the believers who prayed this same psalm together in Acts 4:23-31, after Peter and John's release.</span></span> later recognized this alliance as this psalm's own <span class="tooltip">fulfillment<span class="tooltiptext">The moment a psalm's own prophetic words come true in history &#8212; not a new meaning added to the text, but the meaning the Holy Spirit placed there from the start, now visibly realized in Christ.</span></span>, naming Herod and Pontius Pilate as the "kings" of verse 2.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">The "rulers" were Israel's chief priests, who stirred up the crowd against Jesus before Pilate ever gave the order to crucify Him.<sup class="ref"><a href="#ref-7">[7]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Test where you've quietly set yourself up as your own authority.</em> You already do this too, quietly &#8212; following your own judgment, not God's Word, in how you spend your money, treat other people, and use your time.
</p>

<p>
<span id="cite-8" class="cite-anchor">With money, give &#8212; planned and cheerful, not squeezed out under pressure.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> Set your own amount or percentage in advance, so you're never deciding in the moment &#8212; whether someone asks you or you go looking for someone to give to.
</p>

<p>
<span id="cite-9" class="cite-anchor">With people, treat their needs as seriously as your own.<sup class="ref"><a href="#ref-9">[9]</a></sup></span> When someone shares a real need, ask what you'd want done if the need were yours &#8212; then do that for them.
</p>

<p>
<span id="cite-10" class="cite-anchor">With time, act deliberately &#8212; the days you're given aren't unlimited.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> <span id="cite-11" class="cite-anchor">When you have to choose how to spend your time &#8212; say, time with God in prayer and His Word, <span class="tooltip">faithful work<span class="tooltiptext">Whatever you've been given to do &#8212; a job, but also a chore, an assignment, or any task at all. Not work done to impress the people watching, or done grudgingly just to get the task over with, but work given full, genuine effort &#8212; because you are actually serving Christ.</span></span> done as if for the Lord, or another few minutes of <span class="tooltip">idle distraction<span class="tooltiptext">Scrolling your phone, another show, browsing online, another round of a game &#8212; not recreation itself, which has its own place, but doing any of that without thinking, just to fill the time.</span></span>. Pick whichever one puts <span class="tooltip">God's kingdom<span class="tooltiptext">God's own reign as King, already present through Christ &#8212; not a place, but anything done in obedience to Him and for His purposes: honest work, generous giving, love for the people around you, and time with Him in prayer and His Word.</span></span> first. Instead of reaching for idle distraction, pray for someone by name, or open Scripture and read.<sup class="ref"><a href="#ref-11">[11]</a></sup></span>
</p>

<p>
<em>When you're wronged, answer with restraint, not exaggeration.</em> <span id="cite-12" class="cite-anchor">Even describing kings and rulers who would later conspire to crucify Christ, the psalmist holds back &#8212; "set themselves" and "took counsel together" are far gentler words than the plot itself deserved.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> Restraint like that isn't weakness. <span id="cite-13" class="cite-anchor">Christ Himself showed the same kindness when He was reviled and did not revile in return.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> The next time someone wrongs you, resist the urge to make them out to be worse than they actually are.
</p>

<p>
<em>Don't let a crowd's pressure substitute for your own conviction.</em> <span id="cite-14" class="cite-anchor">The chief priests didn't just decide against Jesus themselves &#8212; they stirred up the crowd to demand Barabbas's release instead, and the crowd complied.<sup class="ref"><a href="#ref-14">[14]</a></sup></span> A manufactured crowd can still feel like a real consensus. Before adding your own voice to any crowd's demand, ask whether you actually believe the demand, or whether you're just following the crowd.
</p>

<p>
<span id="cite-15" class="cite-anchor">You've already failed at every one of these &#8212; money, people, time, restraint, conviction &#8212; and you'll fail again.<sup class="ref"><a href="#ref-15">[15]</a></sup></span> The very kings and rulers this psalm describes crucified Christ &#8212; and from the cross, He prayed for them: <span id="cite-16" class="cite-anchor">"Father, forgive them, for they know not what they do."<sup class="ref"><a href="#ref-16">[16]</a></sup></span> That same forgiveness covers you too, every time you fail.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I stand against Your rule &#8212; quietly following my own judgment, not Your Word, in how I spend my money, treat other people, and use my time. Unlike rage that's loud and open, my rebellion is deliberate: decided in advance, calculated, hidden inside decisions that look completely ordinary. Christ, Your own Anointed, was the true target of that same calculated rebellion, taken all the way to the cross &#8212; and there He prayed for the very people who put Him there: <span id="cite-17" class="cite-anchor">"Father, forgive them, for they know not what they do."<sup class="ref"><a href="#ref-17">[17]</a></sup></span> Forgive me the same way, every time I fail again. Break my quiet self-rule, and bring me under Your rule instead.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Romans 13:1 (ESV): "Let every person be subject to the governing authorities. For there is no authority except from God, and those that exist have been instituted by God."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> 1 Samuel 8:7 (ESV): "Obey the voice of the people in all that they say to you, for they have not rejected you, but they have rejected me from being king over them."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> 2 Samuel 10:6, 19 (ESV): "...the Ammonites sent and hired the Syrians of Beth-rehob and the Syrians of Zobah... And when all the kings who were servants of Hadadezer saw that they had been defeated by Israel, they made peace with Israel and became subject to them." Cf. Psalm 48:4: "For behold, the kings assembled; they came on together."</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Luke 19:11-12, 14 (ESV): "...because they supposed that the kingdom of God was to appear immediately... A nobleman went into a far country to receive for himself a kingdom and then return... But his citizens hated him and sent a delegation after him, saying, 'We do not want this man to reign over us.'"</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Luke 23:12 (ESV): "And Herod and Pilate became friends with each other that very day, for before this they had been at enmity with each other."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Acts 4:27 (ESV): "for truly in this city there were gathered together against your holy servant Jesus, whom you anointed, both Herod and Pontius Pilate, along with the Gentiles and the peoples of Israel."</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Mark 15:11 (ESV): "But the chief priests stirred up the crowd to have him release for them Barabbas instead." Cf. Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:2: "by 'rulers' are to be understood the heads of the priests" &#8212; verified fresh against the primary-source English translation (Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>).</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> 2 Corinthians 9:7 (ESV): "Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver."</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> Philippians 2:3-4 (ESV): "Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. Let each of you look not only to his own interests, but also to the interests of others."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Ephesians 5:15-16 (ESV): "Look carefully then how you walk, not as unwise but as wise, making the best use of the time, because the days are evil."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> Matthew 6:33 (ESV): "But seek first the kingdom of God and his righteousness, and all these things will be added to you." Cf. Colossians 3:23-24: "Whatever you do, work heartily, as for the Lord and not for men, knowing that from the Lord you will receive the inheritance as your reward. You are serving the Lord Christ." Cf. Mark 6:31: "Come away by yourselves to a desolate place and rest a while." Cf. Ecclesiastes 3:1, 4: "For everything there is a season, and a time for every matter under heaven... a time to weep, and a time to laugh."</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:2: "there is the same modesty also in the words 'rage,' 'stand up,' and 'take counsel together;' for the act itself was far more atrocious than the purport of these words would seem to indicate." Verified against the primary-source English translation (Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>). Cf. the Hebrew itself: "set themselves" (יִתְיַצְּבוּ, Hitpael imperfect of <em>yatsav</em>, "to take one's stand") and "took counsel together" (נוֹסְדוּ, Niphal perfect of <em>yasad</em>, "to sit down together, consult") are ordinary, administrative verbs &#8212; not words naming violence or conspiracy directly.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> 1 Peter 2:23 (ESV): "When he was reviled, he did not revile in return; when he suffered, he did not threaten, but continued entrusting himself to him who judges justly."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Mark 15:11 &#8212; see [7] above for the full quotation.</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> Romans 3:23 (ESV): "for all have sinned and fall short of the glory of God." Cf. 1 John 1:8: "If we say we have no sin, we deceive ourselves, and the truth is not in us."</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Luke 23:34 (ESV): "Father, forgive them, for they know not what they do."</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> Luke 23:34 &#8212; see [16] above for the full quotation.</li>
  </ol>
</div>
</details>
`,
    },

{   label: "Psalm 2:3",
    title: "Let Us Burst Their Bonds Apart",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["resentment toward authority", "self-deception", "hidden sin"],
    conditionAngle: "names the private resentment you call devotion, hardening before you even notice &#8212; and points to Christ, the King you were born resisting, who alone frees you from the slavery to sin that feels like freedom.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:3</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`"Let us burst their bonds apart<br>and cast away their cords from us."<br><small>(ESV)</small>`],
      KJV: [`"Let us break their bands asunder,<br>and cast away their cords from us."<br><small>(KJV)</small>`],
      NASB: [`"Let's tear their shackles apart<br>And throw their ropes away from us!"<br><small>(NASB)</small>`],
      NIV: [`"Let us break their chains<br>and throw off their shackles."<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">נְנַתְּקָה אֶת־מוֹסְרוֹתֵימוֹ וְנַשְׁלִיכָה מִמֶּנּוּ עֲבֹתֵימוֹ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>Let us burst</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">נְנַתְּקָה</span>
            <span class="transliteration">(nenattekah)</span>
        </span>
        <span class="definition-list">
            Piel imperfect cohortative of <span dir="rtl">נָתַק</span> (natak) &#8212; to tear away, burst apart, forcibly separate. The cohortative form voices a group's own resolve &#8212; "let us" &#8212; a declared decision, not a request.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Jeremiah 5:5
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>their bonds</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">מוֹסְרוֹתֵימוֹ</span>
            <span class="transliteration">(moseroteimo)</span>
        </span>
        <span class="definition-list">
            Plural construct of <span dir="rtl">מוֹסֵר</span> (moser) &#8212; "bond, fetter, chain" &#8212; plus a third-person plural suffix.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 107:14, Psalm 116:16
        </small>
    </span>
</span>

<p>
The kings and rulers of verse 2 speak here for the first time, in their own quoted words: they call God's rule over them a bondage to be torn off.
</p>

<hr>

<span class="tooltip">
    <strong>and cast away</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְנַשְׁלִיכָה</span>
            <span class="transliteration">(venashlikhah)</span>
        </span>
        <span class="definition-list">
            Conjunctive Hifil imperfect cohortative of <span dir="rtl">שָׁלַךְ</span> (shalak) &#8212; "to throw, cast"; the Hifil intensifies the action into a forceful throwing-off.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 51:11
        </small>
    </span>
</span>

<strong> from us </strong>
<span class="tooltip">
    <strong>their cords</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עֲבֹתֵימוֹ</span>
            <span class="transliteration">(avoteimo)</span>
        </span>
        <span class="definition-list">
            Plural construct of <span dir="rtl">עֲבוֹת</span> (avoth) &#8212; "cord, rope, twisted cordage" &#8212; plus a third-person plural suffix. The same word names God's own bond with His people in Hosea 11:4 &#8212; "cords of kindness," "the bands of love."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Hosea 11:4
        </small>
    </span>
</span>

<p>
Tearing the bonds loose is not enough for them &#8212; they throw the cords away entirely, leaving no trace of the restraint behind. <span id="cite-1" class="cite-anchor">Bonds and cords were the ordinary language of a <span class="tooltip">vassal kingdom's<span class="tooltiptext">A smaller kingdom bound by treaty to serve and pay tribute to a stronger ruling power, in exchange for protection &#8212; not independent, but subordinate to its overlord.</span></span> obligations to its overlord &#8212; casting them off pictures a declared, outright independence, not just resistance to one demand.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
<span id="cite-2" class="cite-anchor">This same phrase &#8212; "burst their bonds apart" &#8212; describes the opposite situation elsewhere in the Psalter. Psalm 107 tells of people bound in hard labor because they had rebelled against God's words and spurned His counsel; only when they cried out to Him did the LORD Himself burst their bonds apart.<sup class="ref"><a href="#ref-2">[2]</a></sup></span> The kings and rulers seize that same freedom-language for the opposite purpose: not calling out to God for release, but declaring their own release from Him.
</p>

<p>
<span id="cite-3" class="cite-anchor">They have liberty and bondage backwards: God's rule is itself liberty; what they call freedom is the real bondage.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span id="cite-4" class="cite-anchor">Every reader can feel, or convince themselves, that God's rule is a burden to escape &#8212; even someone joined to Christ still feels that pull.<sup class="ref"><a href="#ref-4">[4]</a></sup></span> Apart from Christ, though, that escape is the real bondage, and His rule remains the real liberty.
</p>

<p>
<span id="cite-5" class="cite-anchor">When <span class="tooltip">Solomon<span class="tooltiptext">David's son and successor as king over all Israel &#8212; renowned for wisdom, but whose later turn to idolatry (1 Kings 11) set in motion the kingdom's eventual division.</span></span>'s son <span class="tooltip">Rehoboam<span class="tooltiptext">Solomon's son, who became king after him; his harsh response to Israel's plea for relief (1 Kings 12:1-15) triggered the kingdom's split into Judah and Israel.</span></span>'s rule felt like a "heavy yoke," the <span class="tooltip">ten tribes<span class="tooltiptext">The northern tribes of Israel &#8212; all but Judah and Benjamin &#8212; who broke away under Jeroboam to form a separate kingdom, ending centuries of united rule under David's line.</span></span> renounced the <span class="tooltip">house of David<span class="tooltiptext">David's royal dynasty &#8212; the line of kings God promised would rule Israel forever (2 Samuel 7:12-16).</span></span> outright &#8212; "What portion do we have in David?... To your tents, O Israel!" &#8212; rebellion against God's own chosen <span class="tooltip">royal line<span class="tooltiptext">The same Davidic royal line through which Christ, God's promised King, was to come (2 Samuel 7:12-16; Luke 1:32-33).</span></span>.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>

<p><em>"We Have No King but Caesar"</em></p>

<p>
<span id="cite-6" class="cite-anchor">At the cross, Pilate presented Jesus directly: "Behold your king!" The chief priests &#8212; the "rulers" of verse 2 &#8212; answered with this same declaration, spoken aloud at last: "We have no king but Caesar."<sup class="ref"><a href="#ref-6">[6]</a></sup></span> Their own King stood in front of them, and they chose Caesar's rule instead.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Name what you've stopped calling a command.</em> <span id="cite-7" class="cite-anchor">The kings and rulers cast off God's rule over them here &#8212; a rule that takes the form of command: turning from evil, and doing good.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> Is there a sin you've stopped calling sin? <span id="cite-8" class="cite-anchor">Repent and turn back &#8212; a relabeled sin is still a sin.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> Is there a good you know to do and keep leaving undone? <span id="cite-9" class="cite-anchor">That delay is sin, not harmless at all &#8212; do what you know to do.<sup class="ref"><a href="#ref-9">[9]</a></sup></span> <span id="cite-10" class="cite-anchor">Pray for the desire and the ability to follow through &#8212; both are God's to give, not yours to produce.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> <span id="cite-11" class="cite-anchor">And when you fail &#8212; because you will &#8212; don't hide or explain away that failure; look to Christ for forgiveness instead.<sup class="ref"><a href="#ref-11">[11]</a></sup></span>
</p>

<p>
<em>Sincerity isn't proof.</em> <span id="cite-12" class="cite-anchor">These rebels rejected God's Anointed while believing they were acting for His own <span class="tooltip">glory<span class="tooltiptext">God's own honor and worth, rightly recognized. Honoring the Father can't be separated from honoring the Son He sent (John 5:23) &#8212; real devotion to one always includes the other.</span></span>.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> You can sincerely believe you're serving Him and still be rejecting God. Ask whether some part of God's Word you don't keep is rejection, relabeled in your own mind as <span class="tooltip">devotion<span class="tooltiptext">Real devotion to God shows itself in obedience, not just in feeling: "If you love me, you will keep my commandments" (John 14:15).</span></span>.
</p>

<p>
<em>Notice when a feeling becomes a choice.</em> The kings and rulers in this psalm move from a private resolve here in verse 3 to a spoken allegiance at the cross: "We have no king but Caesar." <span id="cite-13" class="cite-anchor">The same shift from private resolve to spoken allegiance can happen in your own life without you noticing &#8212; a private resentment toward one of God's commands hardening into a pattern, relationship, or habit built around avoiding that command.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> <span id="cite-14" class="cite-anchor">Ask God to search you and reveal what that is for you, if anything.<sup class="ref"><a href="#ref-14">[14]</a></sup></span>
</p>

<p>
<em>Bring your failures to the King who frees.</em> Every one of these &#8212; the obedience left undone, the rejection relabeled as devotion, the private resentment becoming a habit &#8212; is exactly the bondage this psalm's rebels mistake for <span class="tooltip">freedom<span class="tooltiptext">Not permission to do as you please, but release from slavery to sin, given only by Christ.</span></span>. Christ, the very King these rebels rejected, is also the only one who frees anyone from that bondage: <span id="cite-15" class="cite-anchor">"if the Son sets you free, you will be free indeed."<sup class="ref"><a href="#ref-15">[15]</a></sup></span> Bring these to Him in prayer &#8212; freedom is His to give.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I call Your rule a burden, even when I never say so aloud &#8212; as if freedom meant escaping You, when escaping You is the <span class="tooltip">real bondage<span class="tooltiptext">Slavery to sin, not a lack of rules to follow &#8212; this is what escaping God's rule actually means, apart from Christ (John 8:34).</span></span>. A private resentment toward one of Your commands can <span class="tooltip">harden<span class="tooltiptext">Not a single decision, but a slow, often unnoticed process &#8212; Scripture calls this "the deceitfulness of sin" (Hebrews 3:13).</span></span> in me before I even notice. I have told myself that setting aside <span class="tooltip">part<span class="tooltiptext">You can sincerely believe you're devoted while quietly excusing one part &#8212; that's self-deception, not open rebellion. But before God, failing in one point makes you guilty of rejecting all of God's Word (James 2:10).</span></span> of Your Word is devotion. Excusing even one part rejects everything You have commanded. Search me and show me where that is true. Christ, You are the very King I was born resisting, and yet You alone free me from slavery to sin &#8212; the very bondage that feels like freedom to me. Whatever You reveal in me, I will bring to You. Give me Your freedom, not my own.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 2:3: "cast away their cords. Pictures independence sought by vassal kingdoms."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Psalm 107:10-14 (ESV): "Some sat in darkness and in the shadow of death, prisoners in affliction and in irons, for they had rebelled against the words of God, and spurned the counsel of the Most High... Then they cried to the LORD in their trouble, and he delivered them from their distress. He brought them out of darkness and the shadow of death, and burst their bonds apart."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:3: "Thus they call the law of Christ, which is the law of liberty and sweetness, 'bands' and a 'yoke'... but, on the other hand, they believe their own law, which is in truth a bondage and state of labour, to be liberty and sweetness." Verified against the primary-source English translation (Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>). Cf. James 1:25 (ESV): "the perfect law, the law of liberty."</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Galatians 5:16-17 (ESV): "But I say, walk by the Spirit, and you will not gratify the desires of the flesh. For the desires of the flesh are against the Spirit, and the desires of the Spirit are against the flesh, for these are opposed to each other, to keep you from doing the things you want to do." Even someone joined to Christ still feels the pull to escape His rule &#8212; the flesh's desire does not end at conversion, only its verdict.</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> 1 Kings 12:4, 16, 19 (ESV): "Your father made our yoke heavy... 'What portion do we have in David? We have no inheritance in the son of Jesse. To your tents, O Israel!'... So Israel has been in rebellion against the house of David to this day."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> John 19:14-15 (ESV): "He said to the Jews, 'Behold your King!' They cried out, 'Away with him, away with him, crucify him!' Pilate said to them, 'Shall I crucify your King?' The chief priests answered, 'We have no king but Caesar.'"</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:3: "These 'bonds' are the commandments of Christ, by which we are taught how to walk in his way. And this 'yoke' or these 'cords' are his judgments, by which we are prohibited from doing evil." Same primary source as ref-3 (Henry Cole translation), a different passage.</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Acts 3:19 (ESV): "Repent therefore, and turn back, that your sins may be blotted out."</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> James 4:17 (ESV): "So whoever knows the right thing to do and fails to do it, for him it is sin."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Philippians 2:13 (ESV): "for it is God who works in you, both to will and to work for his good pleasure."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> 1 John 1:8-9 (ESV): "If we say we have no sin, we deceive ourselves, and the truth is not in us. If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:3: "...in rejecting Christ, they believed that they were acting for the glory of God and of his law." Same primary source as ref-3 and ref-7. Cf. John 16:2 (ESV): "...the hour is coming when whoever kills you will think he is offering service to God." Jesus predicts the same self-deceived opposition &#8212; believing themselves to serve God while acting against Him.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> Hebrews 3:12-13 (ESV): "Take care, brothers, lest there be in any of you an evil, unbelieving heart, leading you to fall away from the living God. But exhort one another every day, as long as it is called 'today,' that none of you may be hardened by the deceitfulness of sin."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Psalm 139:23-24 (ESV): "Search me, O God, and know my heart! Try me and know my thoughts! And see if there be any grievous way in me, and lead me in the way everlasting!"</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> John 8:34-36 (ESV): "Everyone who practices sin is a slave to sin. The slave does not remain in the house forever; the son remains forever. So if the Son sets you free, you will be free indeed."</li>
  </ol>
</div>
</details>
`
    },

{   label: "Psalm 2:4",
    title: "He Who Sits in the Heavens Laughs",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["fear", "discouragement", "self-reliance"],
    conditionAngle: "speaks to feeling shaken or afraid when the world's rebellion against God looks like it's winning &#8212; and reminds you that apart from Christ you were part of that same rebellion, but through Him God now gives you His own unshaken confidence, not someday, but now.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:4</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`He who sits in the heavens laughs;<br>the Lord holds them in derision.<br><small>(ESV)</small>`],
      KJV: [`He that sitteth in the heavens shall laugh:<br>the Lord shall have them in derision.<br><small>(KJV)</small>`],
      NASB: [`He who sits in the heavens laughs,<br>The Lord scoffs at them.<br><small>(NASB)</small>`],
      NIV: [`The One enthroned in heaven laughs;<br>the Lord scoffs at them.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">יוֹשֵׁב בַּשָּׁמַיִם יִשְׂחָק אֲדֹנָי יִלְעַג־לָמוֹ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>He who sits</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יוֹשֵׁב</span>
            <span class="transliteration">(yoshev)</span>
        </span>
        <span class="definition-list">
            Qal participle of <span dir="rtl">יָשַׁב</span> (yashab) &#8212; "to sit, dwell, remain," with an established sense of sitting enthroned as king (cf. Psalm 29:10, Isaiah 40:22). The participle pictures continuous, settled action: not a single act of sitting down, but one who simply is seated, without interruption.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 6:1
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>in the heavens</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַּשָּׁמַיִם</span>
            <span class="transliteration">(bashamayim)</span>
        </span>
        <span class="definition-list">
            Preposition <span dir="rtl">בְּ</span> ("in") plus the definite article and <span dir="rtl">שָׁמַיִם</span> (shamayim) &#8212; the ordinary Hebrew word for the sky, the heavens, plural in form. This pictures God's transcendence and rule, not a literal location in the sky &#8212; heaven itself cannot contain Him (1 Kings 8:27).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 11:4
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>laughs</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִשְׂחָק</span>
            <span class="transliteration">(yischaq)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">שָׂחַק</span> (sachaq) &#8212; a broad root covering laughter of pleasure, play, or scorn, together as much as separately. Here, confident and undisturbed.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Job 5:22
        </small>
    </span>
</span>

<p>
'He who sits' pictures an unbroken, continuous reign. 'In the heavens' names that reign as transcendent &#8212; heaven itself cannot contain Him. This settled, transcendent reign is what makes the laughter that follows confident and undisturbed.
</p>

<hr>

<span class="tooltip">
    <strong>the Lord</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֲדֹנָי</span>
            <span class="transliteration">(Adonai)</span>
        </span>
        <span class="definition-list">
            A "plural of majesty" &#8212; "Lord, Master," a title of sovereign authority. Grammatically and theologically distinct from <span dir="rtl">יְהוָה</span> (YHWH), the covenant name already used in verse 2.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 18:27
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>holds them in derision</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִלְעַג־לָמוֹ</span>
            <span class="transliteration">(yil'ag lamo)</span>
        </span>
        <span class="definition-list">
            Qal imperfect of <span dir="rtl">לָעַג</span> (la'ag) &#8212; "to mock, deride" &#8212; plus <span dir="rtl">לָמוֹ</span> (lamo), an archaic poetic form of "to/at them," joined to the verb in the Masoretic text.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 1:26
        </small>
    </span>
</span>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
So far in this psalm, only the rebels have acted. Now, in verse 4, God Himself responds &#8212; with laughter, He answers the nations' raging, the kings' conspiring, and the rulers' declared independence. Their raging is restless, frantic commotion; His laughter is undisturbed calm. <span id="cite-1" class="cite-anchor">He sees precisely what they are attempting: "the audacity to circumvent His laws and plans as Creator."<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p>
In verse 3 the rebels call God's rule bondage, cords to be thrown off; here God replies both by naming Himself their Master and by answering first with laughter, then with a sharper, deliberate derision. <span id="cite-2" class="cite-anchor">This same sequence recurs elsewhere in Scripture, characteristic of how God meets rejection of His rule.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, every reader is counted among these rebels &#8212; the very ones God meets with laughter and derision. His laughter alone shows how little a rebellion this size threatens Him.
</p>

<p>
<span id="cite-3" class="cite-anchor">David himself lived through this kind of rebellion once before: the Philistines rallied the moment he was anointed king. David asked the LORD whether to go up against them, and the LORD answered plainly: "Go up, for I will certainly give the Philistines into your hand." David then broke through them decisively and named the place for what had happened: "the LORD has broken through my enemies before me like a breaking flood."<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>

<p><em>None of the Rulers of This Age Understood</em></p>

<p>
But this derision reached beyond David's own historical victory. <span id="cite-4" class="cite-anchor">The rulers &#8212; the same chief priests who would later choose Caesar over their own King<sup class="ref"><a href="#ref-4">[4]</a></sup></span> &#8212; believed they had won. <span id="cite-5" class="cite-anchor">They never grasped God's own <span class="tooltip">hidden wisdom<span class="tooltiptext">Paul's term for God's secret plan of salvation through the cross &#8212; decreed before the ages for our glory, hidden until it was fulfilled (1 Corinthians 2:7).</span></span>: "None of the rulers of this age understood this, for if they had, they would not have crucified the Lord of glory."<sup class="ref"><a href="#ref-5">[5]</a></sup></span> Their own rebellion, carried out with full resolve, is exactly what God answers here &#8212; not with wrath yet, but with derision &#8212; and <span id="cite-6" class="cite-anchor">the empty tomb three days later was that derision made visible.<sup class="ref"><a href="#ref-6">[6]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Because you belong to Christ, God gives you His own unshaken confidence.</em> Apart from Christ, this kind of unshaken confidence belongs to God alone. <span id="cite-7" class="cite-anchor">Yet because you <span class="tooltip">belong to Christ<span class="tooltiptext">Ephesians 2:6: God has already "seated us with him in the heavenly places in Christ Jesus" &#8212; not distant help, but Christ's own secure standing, given to believers through union with Him.</span></span>, God gives you that same confidence &#8212; not someday, but now.<sup class="ref"><a href="#ref-7">[7]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>

<p>
Lord, apart from Christ, my resistance to You is nothing less than open rebellion. Rebellion like mine could never actually threaten You, so You would be right to meet me with mockery. This kind of unshaken confidence belongs to You alone. But because I belong to Christ, You give me that same confidence &#8212; not someday, but now. Make that confidence real in how I live: when the world's rebellion against You seems to be winning, let me stay as unshaken as You are, instead of afraid.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 2:4: "God, in His infinite splendor, is not so far removed from creation that He is unaware of human deeds. Ever mindful of His creation, He mocks those who have the audacity to circumvent His laws and plans as Creator."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Psalm 59:8 (ESV): "But you, O LORD, laugh at them; you hold all the nations in derision." Proverbs 1:26 (ESV): "I also will laugh at your calamity; I will mock when terror strikes you." Wisdom personified in Proverbs 1&#8211;9 speaks these words, answering those who reject her instruction &#8212; the same two-verb sequence (laugh, then mock/deride) this verse uses.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> 2 Samuel 5:17, 19&#8211;20 (ESV): "When the Philistines heard that David had been anointed king over Israel, all the Philistines went up to search for David... And David inquired of the LORD, 'Shall I go up against the Philistines? Will you give them into my hand?' And the LORD said to David, 'Go up, for I will certainly give the Philistines into your hand.' And David came to Baal-perazim, and David defeated them there. And he said, 'The LORD has broken through my enemies before me like a breaking flood.'" Same episode already cited at 2:1's ref-3, continued here to its resolution.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> John 19:15 (ESV): "They cried out, 'Away with him, away with him, crucify him!' Pilate said to them, 'Shall I crucify your King?' The chief priests answered, 'We have no king but Caesar.'"</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> 1 Corinthians 2:8 (ESV) &#8212; quoted in full above.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Colossians 2:15 (ESV): "He disarmed the rulers and authorities and put them to open shame, by triumphing over them in him."</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Martin Luther, quoted in <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 2:4, from <em>Luther's Works</em> (AE) 12:25: "Let us laugh at raging Satan and the world (yes, even at sin and our conscience in us). Truly, because the punishment of the godless is delayed up to now, it is certain that God is also laughing, God, who is in heaven and cannot be driven from there by impious men. Therefore He rightly laughs at their vain attempts. We may think that we would also laugh if we were seated in such a high place and a fortress so fortified. . . . But these thoughts reveal our lack of faith. For all of us who believe in Christ are most truly in that same heaven in which the Lord dwells, if not in the flesh, nevertheless in faith and in the Word." Cf. Ephesians 2:6 (ESV): "and raised us up with him and seated us with him in the heavenly places in Christ Jesus."</li>
  </ol>
</div>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
`
    },

{   label: "Psalm 2:5",
    title: "Then He Will Speak to Them in His Wrath",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["self-reliance", "fear of God's wrath"],
    conditionAngle: "names relying on your own willpower, planning, or resourcefulness as though God's decree could still be avoided or reworked &#8212; and points you to Christ, the King already set in place, asking to be kept joined to Him so you escape God's wrath and find safety instead of terror.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:5</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Then he will speak to them in his wrath,<br>and terrify them in his fury, saying,<br><small>(ESV)</small>`],
      KJV: [`Then shall he speak unto them in his wrath,<br>and vex them in his sore displeasure.<br><small>(KJV)</small>`],
      NASB: [`Then He will speak to them in His anger<br>And terrify them in His fury, saying,<br><small>(NASB)</small>`],
      NIV: [`He rebukes them in his anger<br>and terrifies them in his wrath, saying,<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">אָז יְדַבֵּר אֵלֵימוֹ בְאַפּוֹ וּבַחֲרוֹנוֹ יְבַהֲלֵמוֹ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>Then</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אָז</span>
            <span class="transliteration">(az)</span>
        </span>
        <span class="definition-list">
            Adverb, "then" &#8212; a temporal marker, not part of the verb that follows.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 15:1
        </small>
    </span>
</span>
He <span class="tooltip">
    <strong>will speak</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְדַבֵּר</span>
            <span class="transliteration">(yedabber)</span>
        </span>
        <span class="definition-list">
            Piel imperfect of <span dir="rtl">דָּבַר</span> (dabar) &#8212; "to speak, declare," third person masculine singular &#8212; the subject "he" is carried by the verb's own conjugation, not a separate word. Piel is this verb's own ordinary stem for speaking, not an intensive form here &#8212; the imperfect pictures this as sure, future action.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 20:1
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>to them</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֵלֵימוֹ</span>
            <span class="transliteration">(elemo)</span>
        </span>
        <span class="definition-list">
            An archaic poetic form of "to them," used only here in the entire Hebrew Bible &#8212; though the same archaic "-mo" suffix appears elsewhere on this card, in verse 4's own <span dir="rtl">לָמוֹ</span> (lamo).
        </span>
    </span>
</span>
<span class="tooltip">
    <strong>in his wrath</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְאַפּוֹ</span>
            <span class="transliteration">(ve'appo)</span>
        </span>
        <span class="definition-list">
            Preposition <span dir="rtl">בְּ</span> ("in") plus <span dir="rtl">אַף</span> (aph) &#8212; literally "nose, nostril." Anger pictured through the image of flared nostrils and quickened breath &#8212; a metonymy, where a physical symptom stands for the emotion itself. Applied to God, this is anthropopathism: human emotional language used to convey the weight of His action, not a claim that God has literal human passions.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 30:2
        </small>
    </span>
</span>

<p>
'Then' marks this as certain to happen, and 'to them' names the rebels as the ones God now addresses. 'In his wrath' pictures flared nostrils and quickened breath &#8212; human emotional language applied to God, not a description of His own nature.
</p>

<hr>

<span class="tooltip">
    <strong>and in his fury</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וּבַחֲרוֹנוֹ</span>
            <span class="transliteration">(uvacharono)</span>
        </span>
        <span class="definition-list">
            Conjunction plus preposition plus <span dir="rtl">חָרוֹן</span> (charon), from <span dir="rtl">חָרָה</span> (charah) &#8212; "to burn." A burning, kindled anger &#8212; Scripture uses this word overwhelmingly for God's own wrath specifically. Applied to God, this too is anthropopathism &#8212; human emotional language describing God's anger, not a claim that God has literal human passions.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 32:12, which pairs this word with "wrath" together, as this verse does
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>terrify them</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְבַהֲלֵמוֹ</span>
            <span class="transliteration">(yevahalemo)</span>
        </span>
        <span class="definition-list">
            Piel imperfect of <span dir="rtl">בָּהַל</span> (bahal). Qal means "to tremble, to be seized with sudden alarm"; Piel here is causative &#8212; not merely feeling afraid, but causing that fear in someone else.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 83:15
        </small>
    </span>
</span>

<p>
'And in his fury' pictures a burning, kindled anger &#8212; human emotion applied to God, showing the reader what the rebels will feel when they face Him. 'Terrify them' names that feeling as the rebels' real response &#8212; caused by God Himself.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
God already responded to the rebels in verse 4, but only with laughter and derision &#8212; no words yet. Then, here in verse 5, marks the next stage of that same response: God will finally speak.
</p>

<p>
What God is about to say will itself be the judgment. His actual words, in verse 6, are calm and declarative: "As for me, I have set my King on Zion, my holy hill."
</p>

<p>
Because those words are calm, not angry, the wrath and fury of verse 5 are not found in the tone of what God says. The wrath is found instead in what God <span class="tooltip">decrees<span class="tooltiptext">Not merely announcing something, but making it so by the very act of declaring it &#8212; Martin Luther's own reading of this verse: "he shall speak, that is, he shall decree, command, and ordain by his word." Cf. Jeremiah 18:7, where the same kind of speech functions as decisive action, not mere announcement.</span></span>. The rebels made their own plan in verse 3. But God has already decreed His King's place on Zion &#8212; nothing they attempt can undo that decree. Facing that decree carries the same weight as facing someone in visible rage.
</p>

<p>
The psalmist states this same reality twice, in two matching lines: "he will speak to them in his wrath, and terrify them in his fury." Both lines describe the same act, not two different ones &#8212; said twice so the reader cannot miss the point.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
Apart from Christ, the confrontation this verse describes isn't reserved for the ancient nations and kings alone &#8212; every person carries out the same kind of rebellion, and already stands <span class="tooltip">by nature<span class="tooltiptext"><span class="definition-list">Reflects the doctrine of original sin: a condition every person is born into, not a status chosen individually. Ephesians 2:3 pairs this with humanity's own sinful conduct &#8212; "by nature children of wrath, like the rest of mankind."</span></span></span> under God's wrath. <span id="cite-1" class="cite-anchor">What these rebels face here &#8212; God Himself speaking directly against them, terrifying them in fury &#8212; is the same kind of confrontation every reader will one day face too, unless joined to Christ.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p><em>The Wrath of the Lamb</em></p>

<p>
<span id="cite-2" class="cite-anchor">In Revelation 6:15-17, kings of the earth echo the same pattern, terrified and hiding from the face of the one on the throne and from "the wrath of the Lamb" &#8212; Christ's own &#8212; on the day of God's wrath.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
The rebels in verses 1-3 defy God outright, confident their own plotting can free them from His rule. Recognize the same instinct in yourself. The rebels raged against God's rule in public; you carry that same defiance into private, ordinary choices. Instead of repenting, you manage a known sin through willpower. You carry out a decision you know conflicts with God's Word, trusting your own planning instead. Instead of turning to God in prayer, you handle a real need yourself.
</p>

<p>
<span id="cite-3" class="cite-anchor">God has already decreed His King's place on Zion, regardless of the rebels' efforts.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> When you are joined to that King, Jesus Christ, you escape God's wrath. Apart from that union with Christ, all you have is willpower, planning, and resourcefulness &#8212; none of which can undo what God has decreed.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>

<p>
Lord, I confess that I have trusted my own willpower, planning, and resourcefulness instead of turning to You and submitting to what You have already decreed. Lord, I ask that You keep me joined to Christ, the King You have already set in place, so that I escape Your wrath and find safety in Him instead of terror.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Romans 2:8-9 (ESV): "but for those who are self-seeking and do not obey the truth, but obey unrighteousness, there will be wrath and fury. There will be tribulation and distress for every human being who does evil, the Jew first and also the Greek."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Revelation 6:15-17 (ESV): "Then the kings of the earth and the great ones and the generals and the rich and the powerful, and everyone, slave and free, hid themselves in the caves and among the rocks of the mountains, calling to the mountains and rocks, 'Fall on us and hide us from the face of him who is seated on the throne, and from the wrath of the Lamb, for the great day of their wrath has come, and who can stand?'"</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Proverbs 21:30 (ESV): "No wisdom, no understanding, no counsel can avail against the LORD."</li>
  </ol>
</div>
</details>
`
    },

{   label: "Psalm 2:6",
    title: "I Have Set My King on Zion",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synthetic",
    conditions: ["people-pleasing", "pride", "gossip", "crude joking"],
    conditionAngle: "names looking for security in people's approval by laughing along at crude jokes or joining gossip, or raising yourself above others &#8212; and points you to Christ, whom God installed as King on Zion, asking forgiveness and trusting that God, by His own will, accepts you for Christ's sake.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:6</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`"As for me, I have set my King<br>on Zion, my holy hill."<br><small>(ESV)</small>`],
      KJV: [`"Yet have I set my king upon my holy hill of Zion."<br><small>(KJV)</small>`],
      NASB: [`"But as for Me, I have installed My King<br>Upon Zion, My holy mountain."<br><small>(NASB)</small>`],
      NIV: [`"I have installed my king<br>on Zion, my holy mountain."<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">וַאֲנִי נָסַכְתִּי מַלְכִּי עַל־צִיּוֹן הַר־קָדְשִׁי</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

<span class="tooltip">
    <strong>As for me</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וַאֲנִי</span>
            <span class="transliteration">(va'ani)</span>
        </span>
        <span class="definition-list">
            Conjunction <span dir="rtl">וְ</span>, used here in a contrastive sense ("but") rather than plain "and," plus the independent pronoun <span dir="rtl">אֲנִי</span> ("I") &#8212; grammatically unnecessary, since Hebrew's own verb conjugation already marks the subject.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 6:17, the same construction for God's own decisive action
        </small>
    </span>
</span>
I <span class="tooltip">
    <strong>have set</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">נָסַכְתִּי</span>
            <span class="transliteration">(nasakti)</span>
        </span>
        <span class="definition-list">
            Qal perfect of <span dir="rtl">נָסַךְ</span> (nasakh), first person singular &#8212; a separate, distinct verb from the far more common <span dir="rtl">נָסַךְ</span> meaning "to pour out" (a drink offering) or "to cast" (an idol); here this verb means "to install, to set in place."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 8:23, "Ages ago I was set up" &#8212; same root and installation sense, though passive there (Niphal) rather than active
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>my King</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">מַלְכִּי</span>
            <span class="transliteration">(malki)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">מֶלֶךְ</span> (melek), "king," plus the first person singular possessive suffix, marking this king as belonging to God specifically.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 5:2
        </small>
    </span>
</span>

<p>
Though Hebrew doesn't require a separate word for "I" here, God names Himself outright, making the statement emphatic: the king now installed, decisively and completely, is God's own.
</p>

<hr>

<span class="tooltip">
    <strong>on Zion</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עַל־צִיּוֹן</span>
            <span class="transliteration">(al-Tsiyon)</span>
        </span>
        <span class="definition-list">
            Preposition <span dir="rtl">עַל</span> ("on, upon") plus <span dir="rtl">צִיּוֹן</span> (Tsiyon), the fortified hill David captured and made his own city (2 Samuel 5:7) &#8212; later the site of the temple, and the seat of the Davidic throne.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 132:13, "the LORD has chosen Zion; he has desired it for his dwelling place"
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>my holy hill</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַר־קָדְשִׁי</span>
            <span class="transliteration">(har-qodshi)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">הַר</span> ("mountain, hill") in construct with <span dir="rtl">קֹדֶשׁ</span> (qodesh) &#8212; a status of being set apart for God alone, distinct from anything common &#8212; plus the first person singular suffix, literally "the mountain of my holiness."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 3:4, "he answered me from his holy hill" &#8212; the same construct phrase, but there naming the hill as God's own ("his holiness"), since David is the one speaking of the LORD's hill, not claiming the hill as his own the way God does here
        </small>
    </span>
</span>

<p>
God names this hill twice in one breath: first as the stronghold David once captured, then, through the suffix that means "mine," as a hill whose holiness comes directly from God.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
The nations rage; the peoples plot; the kings of the earth set themselves; the rulers take counsel together &#8212; four descriptions of the same rebellion. Verse 3 gives their words directly: "Let us burst their bonds apart and cast away their cords from us."
</p>

<p>
In verse 6, God replies: "As for me, I have set my King on Zion, my holy hill."
</p>

<p>
The rebels speak as "us" &#8212; their claim lasts only as long as they all keep agreeing. God speaks as "I" &#8212; His claim needs no support from outside Himself.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span id="cite-1" class="cite-anchor">By nature you would rather be ruled by your own judgment, a leader you admire, or your money than by the King God set on Zion. Israel did the same when it demanded a king, and God said that in demanding a king they had rejected Him as their king.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
</p>

<p>
<span id="cite-2" class="cite-anchor">God chose David Himself, passing over <span class="tooltip">Saul<span class="tooltiptext"><span class="definition-list">Israel's first king.</span></span></span>, the king Israel had demanded, and <span class="tooltip">Eliab<span class="tooltiptext"><span class="definition-list">Jesse's firstborn son.</span></span></span>, David's oldest brother. In this verse God sets His King on Zion the same way: no people picked Him.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
<span id="cite-3" class="cite-anchor"><span class="tooltip">Samuel<span class="tooltiptext"><span class="definition-list">The prophet who anointed David at the LORD's command.</span></span></span> anointed David because the LORD commanded Samuel to do so.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> <span id="cite-4" class="cite-anchor">Years later, after Saul's reign ended, all the tribes of Israel came to David at <span class="tooltip">Hebron<span class="tooltiptext"><span class="definition-list">The town where David was first made king.</span></span></span>. The tribes told David that they were his own flesh and blood, that David had led Israel out to battle while Saul was king, and that the LORD had said David would shepherd Israel and be its leader. So Israel's elders anointed David king over Israel.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>

<p><em>A King Greater Than David</em></p>

<p>
<span id="cite-5" class="cite-anchor">In Psalm 110, David calls the King who rules from <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The Temple Mount in Jerusalem, where God dwelt among His people.</span></span></span> "my Lord" and does not name Him.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>

<hr>

<p><em>The King at God's Right Hand</em></p>

<p>
<span id="cite-6" class="cite-anchor">The apostle <span class="tooltip">Peter<span class="tooltiptext"><span class="definition-list">One of Jesus' twelve apostles and a witness that God raised Jesus from the dead.</span></span></span>, preaching to the crowd in Jerusalem, named the King David called his Lord: Jesus. Jesus is the King God set on Zion.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">God raised Jesus from the dead and seated Him at God's <span class="tooltip">right hand<span class="tooltiptext"><span class="definition-list">God's right hand is no fixed place in heaven but God's almighty power, in which Christ is installed according to His humanity (Formula of Concord, Solid Declaration VIII, 28).</span></span></span>.<sup class="ref"><a href="#ref-7">[7]</a></sup></span>
</p>

<p>
<span id="cite-8" class="cite-anchor">From there Jesus poured out the Holy Spirit at <span class="tooltip">Pentecost<span class="tooltiptext"><span class="definition-list">The Jewish festival fifty days after Passover, when the Holy Spirit came.</span></span></span>, and the crowd saw and heard what Jesus had poured out.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> <span id="cite-9" class="cite-anchor">Peter called the crowd to repent and be baptized in Jesus' name for the forgiveness of sins, and Peter promised the crowd the <span class="tooltip">gift of the Holy Spirit<span class="tooltiptext"><span class="definition-list">The Holy Spirit Himself, whom God gives through the Word and Baptism.</span></span></span>. God gives you the forgiveness of sins in the name of Jesus, the King God set on Zion, in His Word and in Baptism.<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>

<div class="fulfill-map" role="group" aria-label="How these passages connect">
  <div class="map-step"><span class="map-text">David: chosen by the LORD, anointed by Samuel, later anointed king over Israel by its elders</span><span class="map-cite">1 Samuel 16; 2 Samuel 5</span></div>
  <div class="map-arrow">&#9660;</div>
  <div class="map-row">
    <div class="map-step"><span class="map-text">God, speaking through David by the Holy Spirit: "I have set my King on Zion"</span><span class="map-cite">Psalm 2:6; Acts 4:25</span></div>
    <div class="map-branch-arrow">&#9654;</div>
    <div class="map-step map-branch"><span class="map-text">David calls this King "my Lord" but never names Him</span><span class="map-cite">Psalm 110:1-2</span></div>
  </div>
  <div class="map-divider"><span>Fulfilled in Jesus</span></div>
  <div class="map-step"><span class="map-text">The rebels of Psalm 2 rage against God's King, and Peter's hearers crucified Jesus</span><span class="map-cite">Psalm 2:1-3; Acts 2:23, 36</span></div>
  <div class="map-arrow">&#9660;</div>
  <div class="map-step"><span class="map-text">God raises Jesus and seats Him at His right hand</span><span class="map-cite">Acts 2:32-36</span></div>
  <div class="map-arrow">&#9660;</div>
  <div class="map-step"><span class="map-text">From God's right hand Jesus pours out the Holy Spirit, and the forgiveness of sins is given to you</span><span class="map-cite">Acts 2:33, 38-39</span></div>
</div>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>


<details class="study-section">
<summary>Lessons</summary>

<p>
<span id="cite-10" class="cite-anchor">In your <span class="tooltip">vocations<span class="tooltiptext">The life God has assigned you and called you to &#8212; at work, at home, in your church, and in your community (1 Corinthians 7:17).</span></span>, the approval of the people around you can come to feel like security. To keep that approval, you laugh along at a crude joke or join the <span class="tooltip">gossip<span class="tooltiptext">Telling someone a neighbor's faults, true or false, when that listener has no role in correcting those faults and no need to know. Eagerly asking to hear those faults, with no such need yourself, is part of gossip too. Luther's explanation of the Eighth Commandment calls you instead to "defend [your neighbor], speak well of him, and explain everything in the kindest way" (Small Catechism).</span></span> about a neighbor.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> <span id="cite-11" class="cite-anchor">God's Word names crude joking and gossip as sins, and laughing along or joining the gossip makes those sins your own.<sup class="ref"><a href="#ref-11">[11]</a></sup></span>
</p>

<p>
<span id="cite-12" class="cite-anchor">You can also look for security by exalting yourself over others: taking credit for a coworker's work, or belittling someone to look better.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> <span id="cite-13" class="cite-anchor">Humble yourself "under the mighty hand of God so that at the proper time he may exalt you."<sup class="ref"><a href="#ref-13">[13]</a></sup></span>
</p>

<p>
Jesus Christ is the King God chose and installed on Zion. <span id="cite-14" class="cite-anchor">God needed no creature's approval to install Him as King, and Christ did not exalt Himself to be <span class="tooltip">high priest<span class="tooltiptext">The priest appointed to act on behalf of people in relation to God, offering gifts and sacrifices for sins (Hebrews 5:1).</span></span>; God appointed Him. Christ humbled Himself to the point of death on a cross for all of these sins, and God exalted Him.<sup class="ref"><a href="#ref-14">[14]</a></sup></span> <span id="cite-15" class="cite-anchor">Because of Christ's death, God forgives you and accepts you.<sup class="ref"><a href="#ref-15">[15]</a></sup></span> Losing the approval of the people around you may cost you their friendship. <span id="cite-16" class="cite-anchor">But your security before God comes from Christ, who is at God's right hand interceding for you.<sup class="ref"><a href="#ref-16">[16]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>

<p>
Father, You installed Christ as King on Zion, and His kingship does not depend on the approval of people. I have looked for security in the approval of the people around me, and to keep that approval I have laughed along at crude jokes or joined in gossip about my neighbor. I have raised myself above others by claiming a coworker's work as my own or belittling someone so that people would admire me. Christ died on the cross for these sins; forgive me for His sake. Give me courage to stop laughing along at crude jokes and joining in gossip. Teach me to humble myself before You, to find my security in Your acceptance, to speak well of my neighbor instead of belittling him, and, when people praise me for a coworker's work, to tell them my coworker did the work. The approval I have sought depends on what I do to please people, but You accept me for Christ's sake by Your own will, the same will by which You installed Him as King on Zion.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> 1 Samuel 8:5-7: "and said to him, 'Behold, you are old and your sons do not walk in your ways. Now appoint for us a king to judge us like all the nations.' But the thing displeased Samuel when they said, 'Give us a king to judge us.' And Samuel prayed to the LORD. And the LORD said to Samuel, 'Obey the voice of the people in all that they say to you, for they have not rejected you, but they have rejected me from being king over them.'" (ESV; the quotation in verse 7 continues into verse 8.) Large Catechism, Part I, First Commandment, 3: "That now, I say, upon which you set your heart and put your trust is properly your god." (bookofconcord.org, Triglot translation)</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> 1 Samuel 16:1: "The LORD said to Samuel, 'How long will you grieve over Saul, since I have rejected him from being king over Israel? Fill your horn with oil, and go. I will send you to Jesse the Bethlehemite, for I have provided for myself a king among his sons.'" 1 Samuel 16:6-7: "When they came, he looked on Eliab and thought, 'Surely the LORD's anointed is before him.' But the LORD said to Samuel, 'Do not look on his appearance or on the height of his stature, because I have rejected him. For the LORD sees not as man sees: man looks on the outward appearance, but the LORD looks on the heart.'" 1 Samuel 17:13: "The three oldest sons of Jesse had followed Saul to the battle. And the names of his three sons who went to the battle were Eliab the firstborn, and next to him Abinadab, and the third Shammah." 1 Samuel 12:13: "And now behold the king whom you have chosen, for whom you have asked; behold, the LORD has set a king over you." (ESV)</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> 1 Samuel 16:12-13: "And he sent and brought him in. Now he was ruddy and had beautiful eyes and was handsome. And the LORD said, 'Arise, anoint him, for this is he.' Then Samuel took the horn of oil and anointed him in the midst of his brothers. And the Spirit of the LORD rushed upon David from that day forward. And Samuel rose up and went to Ramah." (ESV)</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> 2 Samuel 5:1-3: "Then all the tribes of Israel came to David at Hebron and said, 'Behold, we are your bone and flesh. In times past, when Saul was king over us, it was you who led out and brought in Israel. And the LORD said to you, "You shall be shepherd of my people Israel, and you shall be prince over Israel."' So all the elders of Israel came to the king at Hebron, and King David made a covenant with them at Hebron before the LORD, and they anointed David king over Israel." 2 Samuel 2:4: "And the men of Judah came, and there they anointed David king over the house of Judah." (ESV)</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Psalm 110:1-2: "A Psalm of David. The LORD says to my Lord: 'Sit at my right hand, until I make your enemies your footstool.' The LORD sends forth from Zion your mighty scepter. Rule in the midst of your enemies!" (ESV)</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Acts 2:34-36: "For David did not ascend into the heavens, but he himself says, ''The Lord said to my Lord, "Sit at my right hand, until I make your enemies your footstool."' Let all the house of Israel therefore know for certain that God has made him both Lord and Christ, this Jesus whom you crucified.'" Peter's hearers had crucified Jesus; see also Acts 2:23: "this Jesus, delivered up according to the definite plan and foreknowledge of God, you crucified and killed by the hands of lawless men." (ESV) See also Acts 4:25-28, the believers' prayer applying the psalm's opening verses to Herod, Pilate, the Gentiles and the peoples of Israel, gathered "against your holy servant Jesus, whom you anointed" (Acts 4:27).</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Acts 2:32-35: "This Jesus God raised up, and of that we all are witnesses. Being therefore exalted at the right hand of God, and having received from the Father the promise of the Holy Spirit, he has poured out this that you yourselves are seeing and hearing. For David did not ascend into the heavens, but he himself says, ''The Lord said to my Lord, "Sit at my right hand, until I make your enemies your footstool."'" (ESV; Peter quoting Psalm 110:1; the quotation continues into verse 36.)</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Acts 2:33: "Being therefore exalted at the right hand of God, and having received from the Father the promise of the Holy Spirit, he has poured out this that you yourselves are seeing and hearing." Acts 2:2-11: "And suddenly there came from heaven a sound like a mighty rushing wind, and it filled the entire house where they were sitting. And divided tongues as of fire appeared to them and rested on each one of them. And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance. Now there were dwelling in Jerusalem Jews, devout men from every nation under heaven. And at this sound the multitude came together, and they were bewildered, because each one was hearing them speak in his own language. And they were amazed and astonished, saying, 'Are not all these who are speaking Galileans? And how is it that we hear, each of us in his own native language? Parthians and Medes and Elamites and residents of Mesopotamia, Judea and Cappadocia, Pontus and Asia, Phrygia and Pamphylia, Egypt and the parts of Libya belonging to Cyrene, and visitors from Rome, both Jews and proselytes, Cretans and Arabians&#8212;we hear them telling in our own tongues the mighty works of God.'" (ESV)</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> Acts 2:38-39: "And Peter said to them, 'Repent and be baptized every one of you in the name of Jesus Christ for the forgiveness of your sins, and you will receive the gift of the Holy Spirit. For the promise is for you and for your children and for all who are far off, everyone whom the Lord our God calls to himself.'" (ESV) Augsburg Confession V, 1-3: "For through the Word and Sacraments, as through instruments, the Holy Ghost is given, who works faith; where and when it pleases God, in them that hear the Gospel." Small Catechism, Baptism: "It works forgiveness of sins, delivers from death and the devil, and gives eternal salvation to all who believe this, as the words and promises of God declare." (bookofconcord.org)</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Galatians 1:10 (ESV): "For am I now seeking the approval of man, or of God? Or am I trying to please man? If I were still trying to please man, I would not be a servant of Christ."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> Ephesians 5:4 (ESV): "Let there be no filthiness nor foolish talk nor crude joking, which are out of place, but instead let there be thanksgiving." Romans 1:29 (ESV): "...They are gossips, ..." Romans 1:32 (ESV): "Though they know God's righteous decree that those who practice such things deserve to die, they not only do them but give approval to those who practice them."</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> 1 Peter 5:5 (ESV): "Likewise, you who are younger, be subject to the elders. Clothe yourselves, all of you, with humility toward one another, for 'God opposes the proud but gives grace to the humble.'"</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> 1 Peter 5:6 (ESV): "Humble yourselves, therefore, under the mighty hand of God so that at the proper time he may exalt you, ..."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Hebrews 5:4-5 (ESV): "And no one takes this honor for himself, but only when called by God, just as Aaron was. So also Christ did not exalt himself to be made a high priest, but was appointed by him who said to him, 'You are my Son, today I have begotten you.'" Philippians 2:8-9 (ESV): "And being found in human form, he humbled himself by becoming obedient to the point of death, even death on a cross. Therefore God has highly exalted him and bestowed on him the name that is above every name." 1 Corinthians 15:3 (ESV): "For I delivered to you as of first importance what I also received: that Christ died for our sins in accordance with the Scriptures."</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> Romans 8:33-34 (ESV): "Who shall bring any charge against God's elect? It is God who justifies. Who is to condemn? Christ Jesus is the one who died&#8212;more than that, who was raised&#8212;who is at the right hand of God, who indeed is interceding for us."</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Romans 8:34 &#8212; see [15] above for the full quotation.</li>
  </ol>
</div>
</details>
`
    },

{   label: "Psalm 2:7",
    title: "You Are My Son",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["comforting the grieving", "witnessing", "need for forgiveness"],
    conditionAngle: "names keeping God's Son from a grieving neighbor, by never speaking of God or by speaking of God but never of His Son &#8212; and points to Christ, condemned for confessing that He is God's Son, who died bearing this sin; the prayer then asks God to forgive you and open your mouth so that your neighbor hears from you that Jesus died for their sins and rose again.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:7</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`I will tell of the decree:<br>The LORD said to me, "You are my Son;<br>today I have begotten you.<br><small>(ESV)</small>`],
      KJV: [`I will declare the decree: the LORD hath said unto me, Thou art my Son; this day have I begotten thee.<br><small>(KJV)</small>`],
      NASB: [`I will surely tell of the decree of the LORD:<br>He said to Me, 'You are My Son,<br>Today I have begotten You.<br><small>(NASB)</small>`],
      NIV: [`I will proclaim the LORD's decree:<br>He said to me, "You are my son;<br>today I have become your father.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">אֲסַפְּרָה אֶל חֹק יְהוָה אָמַר אֵלַי בְּנִי אַתָּה אֲנִי הַיּוֹם יְלִדְתִּיךָ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>

I <span class="tooltip">
    <strong>will tell</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֲסַפְּרָה</span>
            <span class="transliteration">('asapperah)</span>
        </span>
        <span class="definition-list">
            Piel cohortative of <span dir="rtl">סָפַר</span> (saphar), which in its basic stem means "to count." In this stem it means "to recount, to declare": to tell over to others. The cohortative form expresses the speaker's own resolve: "I will tell."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 22:22, "I will tell of your name to my brothers" &#8212; the same form
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>of the decree</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֶל חֹק</span>
            <span class="transliteration">('el choq)</span>
        </span>
        <span class="definition-list">
            Preposition <span dir="rtl">אֶל</span> ("to, concerning") plus <span dir="rtl">חֹק</span> (choq), a prescribed statute or decree, from the root <span dir="rtl">חָקַק</span> (chaqaq), "to engrave, inscribe."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 148:6, "he gave a decree, and it shall not pass away"
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>The LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God &#8212; I AM / He Who Is.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>said to me</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אָמַר אֵלַי</span>
            <span class="transliteration">('amar 'elay)</span>
        </span>
        <span class="definition-list">
            Qal perfect of <span dir="rtl">אָמַר</span> ('amar), "to say," third person singular, plus <span dir="rtl">אֵלַי</span> ("to me"). The perfect presents the saying as a completed act.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 10:1, "At that time the LORD said to me" &#8212; the same words
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>You</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַתָּה</span>
            <span class="transliteration">('attah)</span>
        </span>
        <span class="definition-list">
            The independent pronoun "you." Hebrew uses no verb "are" here; the two words stand side by side, literally "My Son &#8212; you."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 2 Samuel 12:7, "You are the man!" &#8212; the same construction, with no verb
        </small>
    </span>
</span>
are
<span class="tooltip">
    <strong>my Son</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּנִי</span>
            <span class="transliteration">(beni)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">בֵּן</span> (ben), "son," plus the first person singular suffix, "my son."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 4:22, "Thus says the LORD, Israel is my firstborn son" &#8212; the same form, spoken by the LORD
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>today</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַיּוֹם</span>
            <span class="transliteration">(hayyom)</span>
        </span>
        <span class="definition-list">
            The article plus <span dir="rtl">יוֹם</span> (yom), "day" &#8212; literally "the day," the ordinary Hebrew way of saying "this day, today."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 95:7, "Today, if you hear his voice"
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>I</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֲנִי</span>
            <span class="transliteration">('ani)</span>
        </span>
        <span class="definition-list">
            The independent pronoun "I" &#8212; grammatically unnecessary, since the verb that follows already marks its subject.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 2:6, "As for me," the same pronoun
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>have begotten you</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְלִדְתִּיךָ</span>
            <span class="transliteration">(yelidtikha)</span>
        </span>
        <span class="definition-list">
            Qal perfect of <span dir="rtl">יָלַד</span> (yalad), first person singular, plus the suffix "you." The verb most often describes a mother bearing a child; said of a father, it means "to beget," to father a son.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 23:22, "your father who gave you life" &#8212; the same verb, said of a father
        </small>
    </span>
</span>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Insight</summary>

<p>
<span id="cite-1" class="cite-anchor">Earlier in the psalm the rebels say, "Let us burst their bonds apart."<sup class="ref"><a href="#ref-1">[1]</a></sup></span> Here the King says, "I will tell of the decree." Both speeches begin with what the speakers are determined to do. The rebels state their own plan. <span id="cite-2" class="cite-anchor">The King declares what the LORD said to him.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span id="cite-3" class="cite-anchor">The LORD said "You are my Son" to the King He set on Zion, His <span class="tooltip">begotten<span class="tooltiptext"><span class="definition-list">Born of the Father from eternity, not made (Nicene Creed). God promised to make David His firstborn and promised to be a father to Solomon (Psalm 89:26-27; 1 Chronicles 22:10). Jesus did not become God's Son by any promise or appointment: He was God's Son from eternity, and His resurrection declared it (Romans 1:4).</span></span></span> Son.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> <span id="cite-4" class="cite-anchor">Apart from Christ, no reader is God's child; by nature every reader is a <span class="tooltip">child of wrath<span class="tooltiptext"><span class="definition-list">Paul says that all people were 'by nature children of wrath' (Ephesians 2:3). In Hebrew, a person who deserves a punishment can be called a 'son of' that punishment: in 2 Samuel 12:5, David says a man is 'a son of death,' meaning the man deserves to die. Wrath is God's just anger against sin. God punishes sin with death, and after death with eternal punishment in hell (Romans 6:23; Matthew 25:46). A child of wrath is a person God is already angry with for sin, not only someone God will punish later (John 3:36). Every person is sinful from birth (Psalm 51:5; Romans 5:12).</span></span></span>, accountable to God under His law and guilty before Him.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>

<p>
<span id="cite-5" class="cite-anchor">In a promise God gave King David through the prophet <span class="tooltip">Nathan<span class="tooltiptext"><span class="definition-list">A prophet in David's court.</span></span></span>, God called a son of David His son, as God calls the King His Son in this verse: a son from David's own body, whose throne God would establish forever, and to whom God would be a father.<sup class="ref"><a href="#ref-5">[5]</a></sup></span> <span id="cite-6" class="cite-anchor"><span class="tooltip">Solomon<span class="tooltiptext"><span class="definition-list">David's son, who reigned as king after David.</span></span></span> fulfilled God's promise to David in part and for a time: Solomon came from David's body, God called Solomon His son <span class="tooltip">by appointment<span class="tooltiptext"><span class="definition-list">God made Solomon king and called Solomon His son. Solomon was not God's son by nature.</span></span></span>, and Solomon reigned on David's throne, but Solomon died and the kingdom split apart.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> Solomon was a <span class="tooltip">preview<span class="tooltiptext"><span class="definition-list">Jesus said, 'something greater than Solomon is here' (Matthew 12:42).</span></span></span> of Jesus.
</p>

<p><em>The Eternal Son, and Our Adoption as God's Children</em></p>

<p>
<span id="cite-7" class="cite-anchor">Jesus completely and forever fulfills God's promise to David of a son whose throne would last forever: Jesus is descended from David according to the flesh, and Jesus was born of the virgin Mary. In the letter to the <span class="tooltip">Hebrews<span class="tooltiptext"><span class="definition-list">A letter in the New Testament.</span></span></span>, the words of this verse and God's promise to be a father to David's son are both quoted about Jesus.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> <span id="cite-8" class="cite-anchor">Jesus is God's Son by nature, of the same divine nature as His Father, from eternity.<sup class="ref"><a href="#ref-8">[8]</a></sup></span>
</p>

<p>
<span id="cite-9" class="cite-anchor">God sent Jesus, His eternal Son, born under the law, to redeem those under the law, so that through faith in Jesus you, a child of wrath apart from Christ, become God's child by <span class="tooltip">adoption<span class="tooltiptext"><span class="definition-list">God receives you into His family as His child through faith in Jesus, by grace, not by nature.</span></span></span>.<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>

<div class="fulfill-map" role="group" aria-label="Who is called God's son?">
  <div class="map-divider"><span>Who is called God's son?</span></div>
  <div class="map-step"><span class="map-text">Kings of David's line (David, Solomon): God's son by appointment</span><span class="map-cite">Psalm 89:26-27; 1 Chronicles 22:10</span></div>
  <div class="map-arrow">&nbsp;</div>
  <div class="map-step"><span class="map-text">Jesus: God's Son by nature, begotten from eternity</span><span class="map-cite">Psalm 2:7; Hebrews 1:5</span></div>
  <div class="map-arrow">&nbsp;</div>
  <div class="map-step"><span class="map-text">You, through faith in Jesus: God's child by adoption</span><span class="map-cite">Galatians 4:4-5; John 1:12</span></div>
</div>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>


<details class="study-section">
<summary>Lessons</summary>

<p>
The Son the LORD speaks to in this verse is Jesus Christ. <span id="cite-10" class="cite-anchor">The chief teaching of the Christian faith is that this Son "died for our sins, and was raised again for our <span class="tooltip">justification<span class="tooltiptext"><span class="definition-list">God declaring a sinner not guilty and right with Him because of what Christ did. The sinner receives this declaration only by trusting Christ, not by doing good deeds (Romans 3:28).</span></span></span>."<sup class="ref"><a href="#ref-10">[10]</a></sup></span> The comfort God gives you is His Son, who died for your sins and rose again. <span id="cite-11" class="cite-anchor">God gives you that comfort "so that we may be able to comfort those who are in any affliction, with the comfort with which we ourselves are comforted by God."<sup class="ref"><a href="#ref-11">[11]</a></sup></span> <span id="cite-12" class="cite-anchor">God commands you to love your neighbor as yourself.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> <span id="cite-13" class="cite-anchor">When your neighbor grieves, love may first mean sitting with them and weeping with them.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> But love does not keep the comfort of God's Son from your neighbor. If you sit with them but never speak of God, or if you speak of God but never of His Son, they never hear from you that Jesus died for their sins and rose again.
</p>

<p>
<span id="cite-14" class="cite-anchor">At Jesus' trial, the high priest put Him under oath: "tell us if you are the Christ, the Son of God." Jesus confessed that He is the Christ, the Son of God, and the Jewish council said, "He deserves death."<sup class="ref"><a href="#ref-14">[14]</a></sup></span> <span id="cite-15" class="cite-anchor">His accusers told Pilate that Jesus "ought to die because he has made himself the Son of God."<sup class="ref"><a href="#ref-15">[15]</a></sup></span> <span id="cite-16" class="cite-anchor">Jesus was condemned for confessing that He is the Son the LORD speaks to in this verse.<sup class="ref"><a href="#ref-16">[16]</a></sup></span> <span id="cite-17" class="cite-anchor">On the cross, Jesus died bearing your sins, including every way you kept God's Son from your neighbor, by never speaking to them about God or by speaking of God but never of His Son.<sup class="ref"><a href="#ref-17">[17]</a></sup></span> <span id="cite-18" class="cite-anchor">God counts Jesus' obedience to His Father, in His life and in His death, as yours, and forgives those sins for Jesus' sake.<sup class="ref"><a href="#ref-18">[18]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>

<p>
Father, You comforted me with Your Son, who died for my sins and rose again. I have sat with a grieving neighbor but never spoken of You. I have spoken of You but never of Your Son. So my neighbor never heard me tell of the comfort You gave me. Jesus confessed that He is Your Son, and He was condemned for that confession. He died bearing these sins. Count Jesus' obedience, in His life and in His death, as mine, and forgive me for Jesus' sake. When I sit and weep with a grieving neighbor, open my mouth, so that my neighbor hears from me that Jesus died for their sins and rose again.
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Psalm 2:3 (ESV): "Let us burst their bonds apart and cast away their cords from us."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, from his second lecture series on the Psalms (Wittenberg, 1519-1521), on verse 7: "he first introduces the Father as speaking unto him, in order that we may hear more the Father in the Son speaking of the Son, than the Son speaking of himself." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Psalm 2:7 (ESV): "I will tell of the decree: The LORD said to me, 'You are my Son; today I have begotten you.'" Martin Luther, commentary on Psalm 2, from his second lecture series on the Psalms (Wittenberg, 1519-1521), on verse 7, reads the "me" of "The LORD said to me" as Christ: "the words of the Son, declaring the words of the Father concerning himself." Rev. Henry Cole's translation, Luther's Commentary on the First Twenty-Two Psalms (wording copied from the live card's verified note).</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> John 1:12 (ESV): "But to all who did receive him, who believed in his name, he gave the right to become children of God." Ephesians 2:3 (ESV): "among whom we all once lived in the passions of our flesh, carrying out the desires of the flesh and the mind, and were by nature children of wrath, like the rest of mankind." Romans 3:19 (ESV): "Now we know that whatever the law says it speaks to those who are under the law, so that every mouth may be stopped, and the whole world may be held accountable to God." Romans 3:23 (ESV): "for all have sinned and fall short of the glory of God."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> 2 Samuel 7:4, 12-14, 17 (ESV): "But that same night the word of the LORD came to Nathan... When your days are fulfilled and you lie down with your fathers, I will raise up your offspring after you, who shall come from your body, and I will establish his kingdom. He shall build a house for my name, and I will establish the throne of his kingdom forever. I will be to him a father, and he shall be to me a son... In accordance with all these words, and in accordance with all this vision, Nathan spoke to David."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> 1 Chronicles 22:10 (ESV): "He shall build a house for my name. He shall be my son, and I will be his father, and I will establish his royal throne in Israel forever." Cf. Psalm 89:26-27 (ESV), of David: "He shall cry to me, 'You are my Father, my God, and the Rock of my salvation.' And I will make him the firstborn, the highest of the kings of the earth." After Solomon's death the kingdom split: 1 Kings 11:43-12:20 (ESV): "And Solomon slept with his fathers and was buried in the city of David his father. And Rehoboam his son reigned in his place... So Israel has been in rebellion against the house of David to this day."</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Romans 1:3 (ESV): "concerning his Son, who was descended from David according to the flesh." Luke 1:27 (ESV): "to a virgin betrothed to a man whose name was Joseph, of the house of David. And the virgin's name was Mary." Matthew 1:16 (ESV): "and Jacob the father of Joseph the husband of Mary, of whom Jesus was born, who is called Christ." Formula of Concord, Solid Declaration VIII, 6: "Christ Jesus is now in one person at the same time true, eternal God, born of the Father from eternity, and a true man, born of the most blessed Virgin Mary"; VIII, 37: "Thus the Son of God was born of the seed of David according to the flesh, Rom. 1:3." (Concordia Triglotta, bookofconcord.org). Hebrews 1:5 (ESV): "...'You are my Son, today I have begotten you'? Or again, 'I will be to him a father, and he shall be to me a son'?" Acts 13:33 (ESV): "this he has fulfilled to us their children by raising Jesus, as also it is written in the second Psalm, 'You are my Son, today I have begotten you.'" Luke 1:32-33 (ESV): "He will be great and will be called the Son of the Most High. And the Lord God will give to him the throne of his father David, and he will reign over the house of Jacob forever, and of his kingdom there will be no end."</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, on verse 7: "And how discerningly and worthily have all the holy fathers interpreted this passage, 'This day have I begotten thee?' that is, in eternity... He is rightly said therefore to be begotten 'to-day,' that is, being always begotten. For 'to-day' implies neither a yesterday nor a to-morrow, but always a present time, a to-day." Also on verse 7: "...the words of the Son, declaring the words of the Father concerning himself, which is a holy and sacred diversity, commending unto us the nature and equality of the Godhead." Rev. Henry Cole's translation, Luther's Commentary on the First Twenty-Two Psalms (wording copied from the live card's verified notes). The Lutheran Study Bible's note on this verse quotes Philip Melanchthon: "He is by nature the Son into whom the substance of the Father has been propagated" (as quoted in Chemnitz, Loci Theologici 1:88), and Martin Chemnitz: "In Hebrew the word is yalad . . . to beget from the essence" (Loci Theologici 1:101). The Small Catechism, Second Article: "I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord" (Concordia Triglotta, bookofconcord.org). Romans 1:4 (ESV): "and was declared to be the Son of God in power according to the Spirit of holiness by his resurrection from the dead, Jesus Christ our Lord." Cf. Formula of Concord, Solid Declaration VIII, 85, quoting Luther: "From eternity I have it of the Father, before I became man. But when I became man, I received it in time, according to humanity, and kept it concealed until My resurrection and ascension; when it was to be manifested and declared, as St. Paul says, Rom. 1:4" (Concordia Triglotta, bookofconcord.org).</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> Galatians 4:4-5 (ESV): "But when the fullness of time had come, God sent forth his Son, born of woman, born under the law, to redeem those who were under the law, so that we might receive adoption as sons." Cf. Galatians 3:26 (ESV): "for in Christ Jesus you are all sons of God, through faith." Cf. John 1:12 (note [4]).</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Smalcald Articles, Part II, Article I, "The First and Chief Article": "That Jesus Christ, our God and Lord, died for our sins, and was raised again for our justification, Rom. 4:25." (<em>Concordia Triglotta</em>, bookofconcord.org). Cf. Romans 4:25 (ESV): "who was delivered up for our trespasses and raised for our justification."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> 2 Corinthians 1:3-5 (ESV): "Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort, who comforts us in all our affliction, so that we may be able to comfort those who are in any affliction, with the comfort with which we ourselves are comforted by God. For as we share abundantly in Christ's sufferings, so through Christ we share abundantly in comfort too."</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Matthew 22:39 (ESV): "And a second is like it: You shall love your neighbor as yourself."</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> Romans 12:15 (ESV): "Rejoice with those who rejoice, weep with those who weep."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Matthew 26:63-66 (ESV): "But Jesus remained silent. And the high priest said to him, 'I adjure you by the living God, tell us if you are the Christ, the Son of God.' Jesus said to him, 'You have said so. But I tell you, from now on you will see the Son of Man seated at the right hand of Power and coming on the clouds of heaven.' Then the high priest tore his robes and said, 'He has uttered blasphemy. What further witnesses do we need? You have now heard his blasphemy. What is your judgment?' They answered, 'He deserves death.'" Cf. Mark 14:61b-62 (ESV): "Again the high priest asked him, 'Are you the Christ, the Son of the Blessed?' And Jesus said, 'I am, and you will see the Son of Man seated at the right hand of Power, and coming with the clouds of heaven.'"</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> John 19:7 (ESV): "The Jews answered him, 'We have a law, and according to that law he ought to die because he has made himself the Son of God.'"</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, from his second lecture series on the Psalms (Wittenberg, 1519-1521), on verse 7: "And Christ himself throughout the whole Gospel of John does nothing else than manifest himself to be the Son of God, always speaking of God as his Father. And this was what was brought against him at his crucifixion as a capital crime." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text.</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> 1 Peter 2:24 (ESV): "He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed." Formula of Concord, Solid Declaration III, "Of the Righteousness of Faith before God," 58: "Thus neither the divine nor the human nature of Christ by itself is imputed to us for righteousness, but only the obedience of the person who is at the same time God and man. And faith thus regards the person of Christ as it was made under the Law for us, bore our sins, and in His going to the Father offered to His heavenly Father for us poor sinners His entire, complete obedience, from His holy birth even unto death, and has thereby covered all our disobedience which inheres in our nature, and its thoughts, words, and works, so that it is not imputed to us for condemnation, but is pardoned and forgiven out of pure grace, alone for Christ's sake." (<em>Concordia Triglotta</em>, bookofconcord.org)</li>
    <li id="ref-18"><a href="#cite-18" class="ref-back">&#8617;</a> Formula of Concord, Solid Declaration III, "Of the Righteousness of Faith before God," 15: "For since Christ is not man alone, but God and man in one undivided person, He was as little subject to the Law, because He is the Lord of the Law, as He had to suffer and die as far as His person is concerned. For this reason, then, His obedience, not only in suffering and dying, but also in this, that He in our stead was voluntarily made under the Law, and fulfilled it by this obedience, is imputed to us for righteousness, so that, on account of this complete obedience, which He rendered His heavenly Father for us, by doing and suffering, in living and dying, God forgives our sins, regards us as godly and righteous, and eternally saves us." (<em>Concordia Triglotta</em>, bookofconcord.org)</li>
  </ol>
</div>
</details>
`
    },
{   label: "Psalm 2:8",
    title: "Ask of Me",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["intercession for others", "praying for unbelievers"],
    conditionAngle: "names giving up on a person hostile to God, trusting what you see of that person more than God's promise to give His Son the nations &#8212; and points to Jesus, who died for that person and for you; the prayer then asks God to bring that person to faith through His Word.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:8</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Ask of me, and I will make the nations your heritage,<br>and the ends of the earth your possession.<br><small>(ESV)</small>`],
      KJV: [`Ask of me, and I shall give thee the heathen for thine inheritance, and the uttermost parts of the earth for thy possession.<br><small>(KJV)</small>`],
      NASB: [`Ask of Me, and I will surely give the nations as Your inheritance,<br>And the very ends of the earth as Your possession.<br><small>(NASB)</small>`],
      NIV: [`Ask me,<br>and I will make the nations your inheritance,<br>the ends of the earth your possession.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">שְׁאַל מִמֶּנִּי וְאֶתְּנָה גוֹיִם נַחֲלָתֶךָ וַאֲחֻזָּתְךָ אַפְסֵי־אָרֶץ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },
    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
<span class="tooltip">
    <strong>Ask of me</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">שְׁאַל מִמֶּנִּי</span>
            <span class="transliteration">(she'al mimmenni)</span>
        </span>
        <span class="definition-list">
            Qal imperative, masculine singular, of <span dir="rtl">שָׁאַל</span> (sha'al), "to ask, request," plus <span dir="rtl">מִמֶּנִּי</span> (mimmenni), "from me."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 1 Kings 3:5, "Ask what I shall give you" &#8212; the same command, followed by <span dir="rtl">נָתַן</span>, "to give," the word translated "will make" here
        </small>
    </span>
</span>
and I
<span class="tooltip">
    <strong>will make</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְאֶתְּנָה</span>
            <span class="transliteration">(ve'ettenah)</span>
        </span>
        <span class="definition-list">
            Qal cohortative of <span dir="rtl">נָתַן</span> (natan), "to give," first person singular, with the prefix <span dir="rtl">וְ</span>, "and." With two objects, as here, <span dir="rtl">נָתַן</span> means "to make into": "give the nations as your heritage" means "make the nations your heritage." The cohortative form expresses the speaker's own resolve: "I will give."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 17:5, "I have made you the father of a multitude of nations" &#8212; the same word, with two objects
        </small>
    </span>
</span>
the
<span class="tooltip">
    <strong>nations</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">גוֹיִם</span>
            <span class="transliteration">(goyim)</span>
        </span>
        <span class="definition-list">
            Plural of <span dir="rtl">גּוֹי</span> (goy) &#8212; usually the Gentile nations, the peoples outside Israel.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 2:1, "Why do the nations rage" &#8212; the same word
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>your heritage</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">נַחֲלָתֶךָ</span>
            <span class="transliteration">(nachalatekha)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">נַחֲלָה</span> (nachalah), from <span dir="rtl">נָחַל</span> (nachal), "to inherit," plus the suffix "your." An inheritance: property received as an heir's share.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 33:12, "the people whom he has chosen as his heritage" &#8212; the same word
        </small>
    </span>
</span>
and the
<span class="tooltip">
    <strong>ends of the earth</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַפְסֵי־אָרֶץ</span>
            <span class="transliteration">('aphse 'arets)</span>
        </span>
        <span class="definition-list">
            Construct plural of <span dir="rtl">אֶפֶס</span> ('ephes), "end, ceasing," from a root meaning "to come to an end," plus <span dir="rtl">אֶרֶץ</span> ('erets), "earth." The phrase names the earth's farthest limits.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 1 Samuel 2:10, "The LORD will judge the ends of the earth" &#8212; the same phrase
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>your possession</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וַאֲחֻזָּתְךָ</span>
            <span class="transliteration">(va'achuzzatekha)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">אֲחֻזָּה</span> ('achuzzah), a noun from <span dir="rtl">אָחַז</span> ('achaz), "to grasp, take hold of," with the prefix "and" and the suffix "your." Property held by right, especially land. The Hebrew order is "and your possession, the ends of the earth."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 47:11, "and gave them a possession in the land of Egypt" &#8212; the same word
        </small>
    </span>
</span>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Insight</summary>
<p>
So far in the LORD's speech, He has spoken only of Himself and His King. Here He speaks of the nations and says to whom they will belong. <span id="cite-1" class="cite-anchor">Earlier in the psalm the nations rage, and the kings of the earth rise up. All of them plan to burst apart the bonds and cast away the cords of the LORD and His Anointed.<sup class="ref"><a href="#ref-1">[1]</a></sup></span> The LORD promises to make those very nations, the ones trying to break free, His Anointed's own inheritance.
</p>
<p>
<span id="cite-2" class="cite-anchor">The LORD has already set His King on Zion.<sup class="ref"><a href="#ref-2">[2]</a></sup></span> <span id="cite-3" class="cite-anchor">But He has not yet given him the nations. He tells the King to ask for them first, and then He will give them.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Fulfillment</summary>

<p>
The Father tells His Son, Jesus, "Ask of me," and He promises Him <span class="tooltip">the nations<span class="tooltiptext"><span class="definition-list">The peoples outside Israel.</span></span></span>. <span id="cite-4" class="cite-anchor">If you are a <span class="tooltip">Gentile<span class="tooltiptext"><span class="definition-list">A person from one of the nations outside Israel.</span></span></span>, you come from those nations, and apart from Christ you were one of the "strangers to the <span class="tooltip">covenants<span class="tooltiptext"><span class="definition-list">Solemn promises God bound Himself to keep, made with Abraham and his family.</span></span></span> of promise."<sup class="ref"><a href="#ref-4">[4]</a></sup></span> <span id="cite-5" class="cite-anchor">The Gentiles had done nothing to earn a place among God's people, yet the Father gives them to His Son as a gift.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>

<p>
<span id="cite-6" class="cite-anchor">Long before Jesus, the LORD made David, who wrote this psalm,<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">"the head of the nations."<sup class="ref"><a href="#ref-7">[7]</a></sup></span> <span id="cite-8" class="cite-anchor">Yet David's rule reached only the peoples near Israel, and the LORD subdued them under him through war.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> <span id="cite-9" class="cite-anchor">This verse promises the Son far more: nations as far as "the ends of the earth."<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>

<p><em>The Nations Given to the Son</em></p>

<p>
<span id="cite-10" class="cite-anchor">Jesus, the Son of God made man, did what the Father tells Him in this verse: while He lived on earth He asked the Father for the nations, and now, reigning in heaven, He receives them.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> <span id="cite-11" class="cite-anchor">The night before His death, He prayed for "those who will believe in me through their word," the word His apostles would preach.<sup class="ref"><a href="#ref-11">[11]</a></sup></span> <span id="cite-12" class="cite-anchor">Then, after He rose from the dead, He sent those apostles to "make disciples of all nations."<sup class="ref"><a href="#ref-12">[12]</a></sup></span>
</p>

<p>
<span id="cite-13" class="cite-anchor">As the apostles' preaching reached the Gentiles, Paul wrote that Christ came so that they would give glory to God for His mercy, and he quoted David's thanks to the LORD for subduing nations under him: "Therefore I will praise you among the Gentiles."<sup class="ref"><a href="#ref-13">[13]</a></sup></span> <span id="cite-14" class="cite-anchor">Now the Gentiles praise God together with Israel, God's people.<sup class="ref"><a href="#ref-14">[14]</a></sup></span>
</p>

<p>
<span id="cite-15" class="cite-anchor">So the Father answers His Son's asking: He gives Him people from every nation and brings them to faith through the apostles' preaching.<sup class="ref"><a href="#ref-15">[15]</a></sup></span> If you belong to Jesus, you are part of that gift.
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Lessons</summary>

<p>
<span id="cite-16" class="cite-anchor">In this verse the LORD promises to give His King the nations that raged against the LORD and His Anointed.<sup class="ref"><a href="#ref-16">[16]</a></sup></span> <span id="cite-17" class="cite-anchor"><span class="tooltip">Paul<span class="tooltiptext"><span class="definition-list">An apostle of Jesus who wrote many of the New Testament letters.</span></span></span> raged against Jesus as the nations in this psalm did: Paul was hunting down Jesus' followers until Jesus spoke to Paul from heaven on the road to Damascus, and then Paul was baptized and proclaimed in the synagogues that Jesus is the Son of God.<sup class="ref"><a href="#ref-17">[17]</a></sup></span> Paul's story shows that the LORD can bring a person who is fighting against Jesus to faith in Jesus. But Paul's story does not promise that any particular person you pray for will come to faith. Yet Paul's story is a reason to keep praying for a person who is fighting against Jesus.
</p>

<p>
<span id="cite-18" class="cite-anchor">Perhaps you have decided that someone hostile to God will never believe: a relative who has left the church, or a coworker who mocks the Christian faith. If you have stopped praying for that person, or have never prayed for that person, you are judging that person by their hostility to God, though God "desires all people to be saved."<sup class="ref"><a href="#ref-18">[18]</a></sup></span> <span id="cite-19" class="cite-anchor">So this week, when you pray "Your kingdom come" in the Lord's Prayer, name the person you gave up on and ask God to bring that person to faith.<sup class="ref"><a href="#ref-19">[19]</a></sup></span>
</p>

<p>
<span id="cite-20" class="cite-anchor">Long before you pray for the person you gave up on, Jesus, the King to whom the LORD promises the nations in this verse, gave His life for people from every nation.<sup class="ref"><a href="#ref-20">[20]</a></sup></span> <span id="cite-21" class="cite-anchor">Jesus died for all people. He died for the person hostile to God whom you decided would never believe, and He died for you.<sup class="ref"><a href="#ref-21">[21]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Prayer</summary>

<p>
<span id="cite-22" class="cite-anchor">Father, the nations raged against You and against Your Son, the King You installed, yet You told Your Son to ask You for those same nations, and You promised to make them His inheritance.<sup class="ref"><a href="#ref-22">[22]</a></sup></span> But I have decided that a person hostile to You will never believe in Your Son, trusting what I see of that person more than Your promise to give Your Son the nations. <span id="cite-23" class="cite-anchor">I did nothing to earn my own place with You, and I am no more deserving than the person I gave up on.<sup class="ref"><a href="#ref-23">[23]</a></sup></span> <span id="cite-24" class="cite-anchor">Jesus <span class="tooltip">asked You<span class="tooltiptext"><span class="definition-list">Jesus' prayer to His Father the night before His death (John 17:20).</span></span></span> for those who would believe in Him through His apostles' word,<sup class="ref"><a href="#ref-24">[24]</a></sup></span> yet I have not prayed for the person I gave up on. <span id="cite-25" class="cite-anchor">Jesus died for the person I gave up on and for me.<sup class="ref"><a href="#ref-25">[25]</a></sup></span> Forgive me for giving up on that person, for Jesus' sake. Teach me to trust Your promise to Your Son more than what I see of a person. <span id="cite-26" class="cite-anchor">Bring the person I gave up on to faith through Your Word.<sup class="ref"><a href="#ref-26">[26]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Psalm 2:1-3 (ESV): "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying, 'Let us burst their bonds apart and cast away their cords from us.'"</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Psalm 2:6 (ESV): "As for me, I have set my King on Zion, my holy hill."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, from his second lecture series on the Psalms (Wittenberg, 1519-1521), on verse 8: "he is first commanded to ask, and it is promised unto him as that which shall be hereafter." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em> &#8212; verified directly against the primary-source text.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Ephesians 2:11-12 (ESV): "Therefore remember that at one time you Gentiles in the flesh... remember that you were at that time separated from Christ, alienated from the commonwealth of Israel and strangers to the covenants of promise, having no hope and without God in the world."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, on verse 8: "the Gentiles are given to him for an inheritance upon his asking for them as a gift, as being those to whom the promise was not made." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, p. 83. Cf. Ephesians 2:8-9 (ESV): "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Acts 4:25 (ESV): "who through the mouth of our father David, your servant, said by the Holy Spirit, 'Why did the Gentiles rage, and the peoples plot in vain?'"</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Psalm 18:43 (ESV), from David's song of thanks to the LORD (cf. 2 Samuel 22:44): "You delivered me from strife with the people; you made me the head of the nations; people whom I had not known served me."</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Psalm 18:39, 47 (ESV): "For you equipped me with strength for the battle; you made those who rise against me sink under me... the God who gave me vengeance and subdued peoples under me." David's wars were with the kingdoms around Israel (2 Samuel 8:1-14). 2 Samuel 8:14 (ESV): "Then he put garrisons in Edom; throughout all Edom he put garrisons, and all the Edomites became David's servants."</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> Psalm 2:8 (ESV): "the ends of the earth your possession." Cf. Psalm 72:8 (ESV), a prayer for the king: "May he have dominion from sea to sea, and from the River to the ends of the earth!"</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Martin Luther, commentary on Psalm 2, on verse 8: "Christ, therefore, being now upon earth, appointed king upon Mount Zion, asks for the Gentiles, and when he reigns in heaven, he receives the Gentiles which were then promised unto him." Rev. Henry Cole's translation, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, p. 83. Cf. John 17:6 (ESV): "Yours they were, and you gave them to me."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> John 17:20 (ESV): "I do not ask for these only, but also for those who will believe in me through their word."</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Matthew 28:19 (ESV): "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." Cf. Acts 13:47 (ESV), where Paul and Barnabas take the Lord's words through Isaiah (Isaiah 49:6) as His command to them: "For so the Lord has commanded us, saying, 'I have made you a light for the Gentiles, that you may bring salvation to the ends of the earth.'"</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> Romans 15:8-9 (ESV): "For I tell you that Christ became a servant to the circumcised to show God's truthfulness, in order to confirm the promises given to the patriarchs, and in order that the Gentiles might glorify God for his mercy. As it is written, 'Therefore I will praise you among the Gentiles, and sing to your name.'" Paul is quoting the closing words of David's song of thanks, Psalm 18:49 (= 2 Samuel 22:50) (ESV): "For this I will praise you, O LORD, among the nations, and sing to your name."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Romans 15:10 (ESV): "And again it says, 'Rejoice, O Gentiles, with his people.'" Paul quotes the song of Moses, Deuteronomy 32:43, in its Greek (Septuagint) form, not David. "His people" is Israel.</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> John 6:37 (ESV): "All that the Father gives me will come to me, and whoever comes to me I will never cast out." Romans 10:17 (ESV): "So faith comes from hearing, and hearing through the word of Christ." Cf. John 17:6, 20.</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Psalm 2:1-2: "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying," In David's day the nations raged against David, the LORD's anointed king; when the apostles applied Psalm 2, the raging was against Jesus (Acts 4:25-27, especially 4:27).</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> Acts 9:1-6: "But Saul, still breathing threats and murder against the disciples of the Lord, went to the high priest and asked him for letters to the synagogues at Damascus, so that if he found any belonging to the Way, men or women, he might bring them bound to Jerusalem. Now as he went on his way, he approached Damascus, and suddenly a light from heaven shone around him. And falling to the ground, he heard a voice saying to him, 'Saul, Saul, why are you persecuting me?' And he said, 'Who are you, Lord?' And he said, 'I am Jesus, whom you are persecuting. But rise and enter the city, and you will be told what you are to do.'" Acts 13:9: "Saul, who was also called Paul." Acts 9:18-20: "And immediately something like scales fell from his eyes, and he regained his sight. Then he rose and was baptized; and taking food, he was strengthened. For some days he was with the disciples at Damascus. And immediately he proclaimed Jesus in the synagogues, saying, 'He is the Son of God.'" Acts 26:11: "And I punished them often in all the synagogues and tried to make them blaspheme, and in raging fury against them I persecuted them even to foreign cities." Acts 9:15: "But the Lord said to him, 'Go, for he is a chosen instrument of mine to carry my name before the Gentiles and kings and the children of Israel.'"</li>
    <li id="ref-18"><a href="#cite-18" class="ref-back">&#8617;</a> 1 Timothy 2:4 (quoted in full at [19]). Luther, on verse 8 (Cole translation, p. 84): "Let us therefore, lest we should contract the inheritance of Christ, not accuse the word of this psalm of a lie..." And separately: "The authority of the Word is greater than all our capacity. How much greater, then, is it than all our suspicion and the phantom of external appearance?" Luther's own target was judging who belongs to the church now, not giving up on praying for a person. Large Catechism III, 53, on "Thy kingdom come": "Now we pray for both these things, that it may come to those who are not yet in it, and, by daily increase, to us who have received the same, and hereafter in eternal life."</li>
    <li id="ref-19"><a href="#cite-19" class="ref-back">&#8617;</a> 1 Timothy 2:1-4: "First of all, then, I urge that supplications, prayers, intercessions, and thanksgivings be made for all people, for kings and all who are in high positions, that we may lead a peaceful and quiet life, godly and dignified in every way. This is good, and it is pleasing in the sight of God our Savior, who desires all people to be saved and to come to the knowledge of the truth." Matthew 6:10: "Your kingdom come, your will be done, on earth as it is in heaven." Formula of Concord, Solid Declaration XI, 28: "the promise of the Gospel is universalis (universal), that is, it pertains to all men."</li>
    <li id="ref-20"><a href="#cite-20" class="ref-back">&#8617;</a> Revelation 5:9-10: "And they sang a new song, saying, 'Worthy are you to take the scroll and to open its seals, for you were slain, and by your blood you ransomed people for God from every tribe and language and people and nation, and you have made them a kingdom and priests to our God, and they shall reign on the earth.'"</li>
    <li id="ref-21"><a href="#cite-21" class="ref-back">&#8617;</a> 1 Timothy 2:5-6: "For there is one God, and there is one mediator between God and men, the man Christ Jesus, who gave himself as a ransom for all, which is the testimony given at the proper time." Augsburg Confession IV: men "are freely justified for Christ's sake, through faith, when they believe that they are received into favor, and that their sins are forgiven for Christ's sake, who, by His death, has made satisfaction for our sins."</li>
    <li id="ref-22"><a href="#cite-22" class="ref-back">&#8617;</a> Psalm 2:1-2, 6-8 (ESV): "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying, ... As for me, I have set my King on Zion, my holy hill. I will tell of the decree: The LORD said to me, 'You are my Son; today I have begotten you. Ask of me, and I will make the nations your heritage, and the ends of the earth your possession.'" Acts 4:24-27 (ESV): "And when they heard it, they lifted their voices together to God and said, 'Sovereign Lord, who made the heaven and the earth and the sea and everything in them, who through the mouth of our father David, your servant, said by the Holy Spirit, "Why did the Gentiles rage, and the peoples plot in vain? The kings of the earth set themselves, and the rulers were gathered together, against the Lord and against his Anointed"&#8212;for truly in this city there were gathered together against your holy servant Jesus, whom you anointed, both Herod and Pontius Pilate, along with the Gentiles and the peoples of Israel,'"</li>
    <li id="ref-23"><a href="#cite-23" class="ref-back">&#8617;</a> Ephesians 2:8-9 (ESV): "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast."</li>
    <li id="ref-24"><a href="#cite-24" class="ref-back">&#8617;</a> John 17:20 (ESV): "I do not ask for these only, but also for those who will believe in me through their word."</li>
    <li id="ref-25"><a href="#cite-25" class="ref-back">&#8617;</a> 1 Timothy 2:5-6 (ESV): "For there is one God, and there is one mediator between God and men, the man Christ Jesus, who gave himself as a ransom for all, which is the testimony given at the proper time."</li>
    <li id="ref-26"><a href="#cite-26" class="ref-back">&#8617;</a> 1 Timothy 2:4 (ESV): "who desires all people to be saved and to come to the knowledge of the truth." Romans 10:17 (ESV): "So faith comes from hearing, and hearing through the word of Christ."</li>
  </ol>
</div>
</details>
`
    },

{   label: "Psalm 2:9",
    title: "A Rod of Iron",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["pride", "resisting correction", "blaming others", "need for forgiveness"],
    conditionAngle: "names arguing with God's Word when it names your sin, by giving reasons, blaming someone else, or thinking of other people who needed the rebuke &#8212; and points to Jesus, the King whose rod is His Word, who died for these sins; the prayer then asks God to forgive you and teach you to call your sin your own, and Jesus, your advocate, speaks to the Father for you.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:9</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`You shall break them with a rod of iron<br>and dash them in pieces like a potter's vessel."<br><small>(ESV)</small>`],
      KJV: [`Thou shalt break them with a rod of iron; thou shalt dash them in pieces like a potter's vessel.<br><small>(KJV)</small>`],
      NASB: [`You shall break them with a rod of iron,<br>You shall shatter them like earthenware.'<br><small>(NASB)</small>`],
      NIV: [`You will break them with a rod of iron;<br>you will dash them to pieces like pottery."<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">תְּרֹעֵם בְּשֵׁבֶט בַּרְזֶל כִּכְלִי יוֹצֵר תְּנַפְּצֵם</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },
    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
You shall
<span class="tooltip">
    <strong>break them</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תְּרֹעֵם</span>
            <span class="transliteration">(tero'em)</span>
        </span>
        <span class="definition-list">
            Qal imperfect, second person masculine singular, of <span dir="rtl">רָעַע</span> (ra'a'), "to break, shatter," plus the suffix "them." Hebrew was first written in consonants only; the vowel marks were added later. Read with the printed vowels, these consonants give "break them." Read with other vowels, as <span dir="rtl">תִּרְעֵם</span> (tir'em), the same consonants give "shepherd them," from a different word, <span dir="rtl">רָעָה</span> (ra'ah), "to shepherd," used of a ruler over a people. The "shepherd them" reading lies behind the ESV footnote "You shall rule." "Shepherd" is not a meaning of "break"; "shepherd them" is a second way to read the consonants of "break them."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Job 34:24, "He shatters the mighty" &#8212; the same word. Micah 7:14, "Shepherd your people with your staff" &#8212; <span dir="rtl">רָעָה</span>, "to shepherd," beside <span dir="rtl">שֵׁבֶט</span>, the word translated "rod" here
        </small>
    </span>
</span>
with a
<span class="tooltip">
    <strong>rod</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּשֵׁבֶט</span>
            <span class="transliteration">(beshevet)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">בְּ</span>, "with," plus <span dir="rtl">שֵׁבֶט</span> (shevet), "rod, staff; scepter; tribe."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: a shepherd's rod (Psalm 23:4, "your rod"; Leviticus 27:32, "the herdsman's staff"), a rod for discipline (Proverbs 13:24, "spares the rod"), and a king's scepter (Genesis 49:10, "The scepter shall not depart from Judah") &#8212; the same word in each
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>of iron</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַּרְזֶל</span>
            <span class="transliteration">(barzel)</span>
        </span>
        <span class="definition-list">
            Noun, "iron."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Jeremiah 15:12, "Can one break iron" &#8212; the same word, beside <span dir="rtl">רָעַע</span>, the word translated "break" here
        </small>
    </span>
</span>

<p>
Luther and the editors of <span class="tooltip"><em>The Lutheran Study Bible</em><span class="tooltiptext"><span class="definition-list">A study Bible published by Concordia Publishing House in 2009.</span></span></span> differ over whether "break" in this verse means to rule or to break in pieces. <span id="cite-1" class="cite-anchor">The editors of <em>The Lutheran Study Bible</em> read "break" in this verse as meaning to rule, because writers in <span class="tooltip">Mesopotamia<span class="tooltiptext"><span class="definition-list">The land of Assyria and Babylon, the great empires of Israel's world.</span></span></span> often compared a king's rule to smashing pottery, and the editors point to the ESV footnote on "break."<sup class="ref"><a href="#ref-1">[1]</a></sup></span> <span id="cite-2" class="cite-anchor">Luther prefers "break in pieces" to "rule" and to "feed," the word <span class="tooltip">Jerome<span class="tooltiptext"><span class="definition-list">A church father (died 420) who translated the Bible into Latin.</span></span></span> used for the "shepherd them" reading in his Latin translation from the Hebrew. Luther reasons that a rod of iron suits breaking in pieces better than ruling or feeding, and that the word "rod" alone would have been enough if "break" meant to rule.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
</p>

<hr>

and
<span class="tooltip">
    <strong>dash them in pieces</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תְּנַפְּצֵם</span>
            <span class="transliteration">(tenappetsem)</span>
        </span>
        <span class="definition-list">
            Piel imperfect, second person masculine singular, of <span dir="rtl">נָפַץ</span> (naphats), "to shatter," plus the suffix "them." In the Piel stem the word means "to dash to pieces."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Jeremiah 13:14, "I will dash them one against another" &#8212; the same word and stem
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>like a potter's vessel</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כִּכְלִי יוֹצֵר</span>
            <span class="transliteration">(kikhli yotser)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">כְּ</span>, "like," plus <span dir="rtl">כְּלִי</span> (keli), "vessel, jar," and <span dir="rtl">יוֹצֵר</span> (yotser), Qal participle, masculine singular, of <span dir="rtl">יָצַר</span> (yatsar), "to form, fashion": "one who forms," a potter.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Jeremiah 19:11, "as one breaks a potter's vessel" &#8212; the same two words
        </small>
    </span>
</span>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Insight</summary>
<p>
In verse 8 the LORD promises to give the nations to His King, but here the LORD tells the King that he will break the nations with a rod of iron and dash them in pieces. <span id="cite-3" class="cite-anchor">The editors of The Lutheran Study Bible take the iron as a picture of strength and the <span class="tooltip">potter's vessel<span class="tooltiptext"><span class="definition-list">A clay pot or jar.</span></span></span> as a picture of weakness,<sup class="ref"><a href="#ref-3">[3]</a></sup></span> and in the LORD's words the nations are like the potter's vessel. <span id="cite-4" class="cite-anchor">The King began to report the LORD's decree in verse 7, and the decree ends here, with the King breaking the nations. The very next words, in verse 10, are spoken to the kings and rulers of the earth.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Fulfillment</summary>

<p>
Earlier in the psalm the nations rage against the LORD and against His <span class="tooltip">Anointed<span class="tooltiptext"><span class="definition-list">The King the LORD chose and set apart by having oil poured on his head. From the Hebrew word for 'anointed' comes the title 'Messiah,' which is 'Christ' in Greek.</span></span></span>, and in this verse the King <span class="tooltip">breaks<span class="tooltiptext"><span class="definition-list">To defeat the nations completely.</span></span></span> those nations. <span id="cite-5" class="cite-anchor"><span class="tooltip">Paul<span class="tooltiptext"><span class="definition-list">An apostle of Jesus who wrote many of the New Testament letters.</span></span></span> says that <span class="tooltip">Jews<span class="tooltiptext"><span class="definition-list">A person from the people of Israel.</span></span></span> and <span class="tooltip">Gentiles<span class="tooltiptext"><span class="definition-list">A person from one of the nations outside Israel.</span></span></span> alike are under sin, so apart from Christ every reader is one of the rebels whom the King breaks with the <span class="tooltip">rod of iron<span class="tooltiptext"><span class="definition-list">A king's rod, or scepter, made of iron, a picture of the King's strength.</span></span></span> and dashes in pieces like a potter's vessel.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>

<p>
<span id="cite-6" class="cite-anchor">In Psalm 89 the LORD warned that the punishment of rebels would reach even David's own children: if they forsook His law, He would discipline them with the rod.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">But in the same warning the LORD swore that He would not take His steadfast love away from David.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> <span id="cite-8" class="cite-anchor">The kings of <span class="tooltip">Judah<span class="tooltiptext"><span class="definition-list">The southern kingdom, ruled from Jerusalem.</span></span></span>, who sat on David's throne, were David's children.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> <span id="cite-9" class="cite-anchor">Centuries after David, the last kings of Judah did evil in the LORD's sight, and the people of Jerusalem turned from the LORD to other gods.<sup class="ref"><a href="#ref-9">[9]</a></sup></span> <span id="cite-10" class="cite-anchor">Because the people had forsaken the LORD, He said through the prophet <span class="tooltip">Jeremiah<span class="tooltiptext"><span class="definition-list">A prophet in Jerusalem in the last years of the kings who reigned there.</span></span></span> that He would break Jerusalem and its people like a potter's vessel, beyond mending. Later the forces of the king of Babylon burned Jerusalem and broke down its walls.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> <span id="cite-11" class="cite-anchor">Judah's last kings came under the LORD's punishment, so none of those kings is the King of Psalm 2:9, who will break the nations.<sup class="ref"><a href="#ref-11">[11]</a></sup></span>
</p>

<p><em>The Son Who Rules with a Rod of Iron</em></p>

<p>
<span id="cite-12" class="cite-anchor">In his visions, the apostle <span class="tooltip">John<span class="tooltiptext"><span class="definition-list">One of Jesus' twelve apostles, who wrote down the visions in the Book of Revelation, the last book of the Bible.</span></span></span> saw a woman give birth to a male child who is to rule all the nations with a rod of iron. That child is Jesus, David's descendant, in whom the LORD keeps His oath not to take His steadfast love away from David.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> <span id="cite-13" class="cite-anchor">Later in his visions, John saw a rider called <span class="tooltip">The Word of God<span class="tooltiptext"><span class="definition-list">A name for Jesus (John 1:1, 14).</span></span></span>. John writes that a sword comes from the rider's mouth to strike down the nations and that the rider will rule them with a rod of iron.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> <span id="cite-14" class="cite-anchor"><span id="cite-15" class="cite-anchor">In John's vision of the rider, the sword and the rod of iron both picture judgment.<sup class="ref"><a href="#ref-14">[14]</a></sup><sup class="ref"><a href="#ref-15">[15]</a></sup></span></span> <span id="cite-16" class="cite-anchor">John took his picture of the rod of iron from Psalm 2:9, so Jesus is the King of that verse, who will break the nations in judgment.<sup class="ref"><a href="#ref-16">[16]</a></sup></span>
</p>

<p>
Yet God rescues rebels from the rod of iron through Jesus. <span id="cite-17" class="cite-anchor">Paul says that God, by His grace, freely <span class="tooltip">justifies<span class="tooltiptext"><span class="definition-list">Declares sinners righteous for Christ's sake, through faith, forgiving their sins.</span></span></span> sinners through the <span class="tooltip">redemption<span class="tooltiptext"><span class="definition-list">Christ setting sinners free from sin and death by His death on the cross.</span></span></span> in Christ Jesus, and that God justifies all who believe in Jesus Christ, with no distinction.<sup class="ref"><a href="#ref-17">[17]</a></sup></span> <span id="cite-18" class="cite-anchor">In the letter Jesus sent to the church in <span class="tooltip">Thyatira<span class="tooltiptext"><span class="definition-list">A city in what is now western Turkey.</span></span></span>, He promises that the person who conquers through faith will receive authority over the nations and rule them with a rod of iron.<sup class="ref"><a href="#ref-18">[18]</a></sup></span> <span id="cite-19" class="cite-anchor">So a rebel whom God forgives through faith will <span class="tooltip">reign with Jesus<span class="tooltiptext"><span class="definition-list">Believers will share Christ's rule as King in the life to come. Paul writes, 'If we have died with him, we will also live with him; if we endure, we will also reign with him' (2 Timothy 2:11-12).</span></span></span>.<sup class="ref"><a href="#ref-19">[19]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Lessons</summary>

<p>
<span id="cite-20" class="cite-anchor">In <span class="tooltip">John's vision<span class="tooltiptext"><span class="definition-list">The vision the apostle John wrote down in Revelation 19.</span></span></span>, Jesus is the rider called the <span class="tooltip">Word of God<span class="tooltiptext"><span class="definition-list">A name for Jesus (John 1:1, 14).</span></span></span>, and He will rule the nations with the rod of iron from this psalm.<sup class="ref"><a href="#ref-20">[20]</a></sup></span> <span id="cite-21" class="cite-anchor">In that vision, the rod of iron pictures Christ the King as the final judge, who condemns everyone who does not <span class="tooltip">believe<span class="tooltiptext"><span class="definition-list">To believe in God's Son is to trust Jesus as your Savior and to rely on Him to be saved and to have eternal life (John 3:16-18).</span></span></span> in God's Son.<sup class="ref"><a href="#ref-21">[21]</a></sup></span> <span id="cite-22" class="cite-anchor">Luther reads the rod of iron as <span class="tooltip">Christ's Word<span class="tooltiptext"><span class="definition-list">Here, everything Christ says to you in Scripture: His Law, which shows you your sin, and His Gospel, through which God forgives your sin. The Holy Spirit speaks and works through this Word (Formula of Concord, Solid Declaration V.3-4, V.11).</span></span></span>, the <span class="tooltip">scepter<span class="tooltiptext"><span class="definition-list">A king's rod or staff, held as the sign of his royal rule.</span></span></span> by which Christ rules His kingdom without force of weapons.<sup class="ref"><a href="#ref-22">[22]</a></sup></span> <span id="cite-23" class="cite-anchor">Christ's Word is at work now, not only at the final judgment: by His Word, Christ the King <span class="tooltip">breaks the proud<span class="tooltiptext"><span class="definition-list">Luther's picture, taken from the rod of iron in Psalm 2:9: through His Word, Christ humbles proud sinners.</span></span></span> when He <span class="tooltip">terrifies<span class="tooltiptext"><span class="definition-list">Here, Christ shows sinners their sin and God's judgment on that sin, and they become afraid, as the crowd who heard Peter preach at Pentecost was "cut to the heart" (Acts 2:37).</span></span></span> and humbles them.<sup class="ref"><a href="#ref-23">[23]</a></sup></span> When God <span class="tooltip">rebukes<span class="tooltiptext"><span class="definition-list">Here, God names your sin plainly in His Word and tells you that the sin is wrong in His sight.</span></span></span> you in the Bible, Christ the King is humbling your pride with His rod. <span id="cite-24" class="cite-anchor">Through God's words of rebuke, the Holy Spirit shows you your sin and brings you to true sorrow over that sin, a sorrow you do not produce yourself.<sup class="ref"><a href="#ref-24">[24]</a></sup></span> <span id="cite-25" class="cite-anchor">Take God's rebuke exactly as written, without softening His words, because the Holy Spirit works through those very words.<sup class="ref"><a href="#ref-25">[25]</a></sup></span>
</p>

<p>
Yet God's rebuke of your pride is not the last work He does in you. <span id="cite-26" class="cite-anchor">The Lutheran theologians who wrote the <span class="tooltip">Formula of Concord<span class="tooltiptext"><span class="definition-list">A confession of faith of the Lutheran church.</span></span></span> call God's rebuke of sin His "<span class="tooltip">alien work<span class="tooltiptext"><span class="definition-list">God's strange work of rebuking and bringing down sinners, which is not His own work of comfort and grace (Isaiah 28:21).</span></span></span>." They teach that the Holy Spirit, the Spirit of Christ, rebukes sinners in order that He may then do His own work, comforting them with the Gospel.<sup class="ref"><a href="#ref-26">[26]</a></sup></span> <span id="cite-27" class="cite-anchor"><span id="cite-28" class="cite-anchor">Luther sees both the rebuke and the comfort in the one rod of iron. He calls the rod the holy <span class="tooltip">Gospel of Christ<span class="tooltiptext"><span class="definition-list">Here "Gospel" means the whole teaching of Christ: both His rebuke of sin and His forgiveness (Formula of Concord, Solid Declaration V.4).</span></span></span> and says that Christ's Word is harsh to the sinful flesh and sweet to your spirit as God <span class="tooltip">renews it<span class="tooltiptext"><span class="definition-list">Here, God makes your inner self new: through His Word, the Holy Spirit creates faith in you and a heart that delights in God's Word, and He keeps renewing you all your life (Psalm 1:2; Psalm 51:10).</span></span></span>.<sup class="ref"><a href="#ref-27">[27]</a></sup><sup class="ref"><a href="#ref-28">[28]</a></sup></span></span> <span id="cite-29" class="cite-anchor">The same Word of Christ that humbles your pride then comforts you with the Gospel, through which God forgives your sins for Jesus' sake.<sup class="ref"><a href="#ref-29">[29]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Prayer</summary>

<p>
<span id="cite-30" class="cite-anchor">Father, You told Your Son, Jesus, the King, that He will <span class="tooltip">break<span class="tooltiptext"><span class="definition-list">To defeat the nations completely.</span></span></span> the raging nations with a rod of iron.<sup class="ref"><a href="#ref-30">[30]</a></sup></span> <span id="cite-31" class="cite-anchor">Even now Your Son humbles the proud with that rod of iron, which is His <span class="tooltip">Word<span class="tooltiptext"><span class="definition-list">Here, everything Jesus says in Scripture: His Law, which shows you your sin, and His Gospel, through which God forgives your sin.</span></span></span>.<sup class="ref"><a href="#ref-31">[31]</a></sup></span> <span id="cite-32" class="cite-anchor">He speaks His Word to me when I read or hear Scripture.<sup class="ref"><a href="#ref-32">[32]</a></sup></span> <span id="cite-33" class="cite-anchor">But when Your Son names my sin in His Word, I give reasons for what I did. I put the blame for my own sin on someone else. I hear a <span class="tooltip">rebuke<span class="tooltiptext"><span class="definition-list">Here, God names a person's sin plainly in His Word and says that the sin is wrong in His sight.</span></span></span> in a sermon and think of other people who needed that rebuke. Pride rises in me against Your Son's Word.<sup class="ref"><a href="#ref-33">[33]</a></sup></span> <span id="cite-34" class="cite-anchor">Yet Jesus, whose Word I argue with, died for these sins.<sup class="ref"><a href="#ref-34">[34]</a></sup></span> <span id="cite-35" class="cite-anchor">Forgive me <span class="tooltip">for Jesus' sake<span class="tooltiptext"><span class="definition-list">Because of what Jesus has done for you.</span></span></span>. When Your Son names my sin, teach me to call that sin mine and to hear His rebuke as spoken to me.<sup class="ref"><a href="#ref-35">[35]</a></sup></span> <span id="cite-36" class="cite-anchor">I need no defense of my own before You, because Jesus, the King whose rod is His Word, is my <span class="tooltip">advocate<span class="tooltiptext"><span class="definition-list">Here, the person who speaks for you to the Father: Jesus, who died as the sacrifice for our sins.</span></span></span>.<sup class="ref"><a href="#ref-36">[36]</a></sup></span> <span id="cite-37" class="cite-anchor">Jesus speaks to You for me now.<sup class="ref"><a href="#ref-37">[37]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 2:9: "'break': In Mesopotamian texts, a king's rule was often likened to the act of smashing pottery. Thus, 'break' here means to rule (see ESV note). iron . . . potter's vessel. Synonyms for strength and weakness."</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:9, trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>: "'Thou shalt rule them,' is, in Hebrew, throeim, which Jerome translates, 'Thou shalt feed them.' ... And this last signification, as far as I am capable of judging, is the most applicable to the present passage. First, because a 'rod of iron,' as every one knows, is more fit for bruising and breaking in pieces, than for ruling or feeding. And secondly, had ruling been signified, it would have been sufficient to have said 'rod' only." Luther supports this with Daniel 2:40: "For as much as iron breaketh in pieces and subdueth all things." Jerome, Psalms translated from the Hebrew (<em>Psalterium iuxta Hebraeos</em>), Psalm 2:9: "pasces eos in virga ferrea" ("you shall feed them with a rod of iron"). Brown-Driver-Briggs Hebrew lexicon, on Psalm 2:9, lists the ancient translations as reading tir'em, from ra'ah, "to shepherd": "read tir'em, see I. ra'ah [LXX, Syriac, Vulgate]."</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em> (Concordia Publishing House), note on Psalm 2:9: "iron . . . potter's vessel. Synonyms for strength and weakness." (Full note at [1] above.)</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Psalm 2:7-10 (ESV). The LORD's quoted words open in verse 7 and close at the end of verse 9: "I will tell of the decree: The LORD said to me, 'You are my Son; today I have begotten you. Ask of me, and I will make the nations your heritage, and the ends of the earth your possession. You shall break them with a rod of iron and dash them in pieces like a potter's vessel.' Now therefore, O kings, . . . O rulers of the earth."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Romans 3:9 (ESV): "What then? Are we Jews any better off? No, not at all. For we have already charged that all, both Jews and Greeks, are under sin." Psalm 2:1-3 (ESV): "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying, 'Let us burst their bonds apart and cast away their cords from us.'"</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Psalm 89:30-32 (ESV): "If his children forsake my law and do not walk according to my rules, ... then I will punish their transgression with the rod and their iniquity with stripes." Psalm 89:32 uses the same Hebrew word for "rod" (shebet) as Psalm 2:9. <em>The Lutheran Study Bible</em> cross-references Psalm 89:23 on "break" in Psalm 2:9 (Psalm 89:23, ESV: "I will crush his foes before him and strike down those who hate him").</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Psalm 89:33-35 (ESV): "but I will not remove from him my steadfast love or be false to my faithfulness. I will not violate my covenant or alter the word that went forth from my lips. Once for all I have sworn by my holiness; I will not lie to David." Psalm 89, heading (ESV): "A Maskil of Ethan the Ezrahite." The psalm's lament follows in 89:38-51. For the LORD's promise to David, see the Psalm 2:7 Fulfillment.</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Jeremiah 22:2 (ESV): "Hear the word of the LORD, O king of Judah, who sits on the throne of David." That these kings are the "children" of Psalm 89:30 is the study's own conclusion.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> 2 Kings 23:32 (ESV), on Jehoahaz: "And he did what was evil in the sight of the LORD, according to all that his fathers had done." 2 Kings 23:37 (ESV), on Jehoiakim: "And he did what was evil in the sight of the LORD, according to all that his fathers had done." 2 Kings 24:9 (ESV), on Jehoiachin: "And he did what was evil in the sight of the LORD, according to all that his father had done." 2 Kings 24:19 (ESV), on Zedekiah: "And he did what was evil in the sight of the LORD, according to all that Jehoiakim had done." Tying these kings to the warning of Psalm 89:30-32 is the study's own conclusion. On the people, Jeremiah 19:4 (ESV): "Because the people have forsaken me and have profaned this place by making offerings in it to other gods."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Jeremiah 19:1, 3, 10-11 (ESV): "Thus says the LORD, 'Go, buy a potter's earthenware flask ... and say, "Hear the word of the LORD, O kings of Judah and inhabitants of Jerusalem." ... Then you shall break the flask in the sight of the men who go with you, and shall say to them, "Thus says the LORD of hosts: So will I break this people and this city, as one breaks a potter's vessel, so that it can never be mended."'" <em>The Lutheran Study Bible</em> cross-references Jeremiah 19:11 on "a potter's vessel" in Psalm 2:9. 2 Kings 25:8-10: the forces of the king of Babylon burned the house of the LORD, the king's house and all the houses of Jerusalem, and "broke down the walls around Jerusalem." Jeremiah 1:2-3 dates Jeremiah's ministry from Josiah to Zedekiah.</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> The LORD's punishment of Judah's last kings: Jehoahaz, bound by Pharaoh Neco and taken to Egypt (2 Kings 23:33-34); Jehoiakim, against whom the LORD sent raiding bands (2 Kings 24:2-3); Jehoiachin, taken to Babylon (2 Kings 24:12-15); Zedekiah, blinded and taken to Babylon (2 Kings 25:6-7). That these kings are therefore not the King of Psalm 2:9, who will break the nations, is the study's own conclusion from Psalm 2:9; Jeremiah 19:3, 10-11; 22:2; and 2 Kings 23-25.</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Revelation 12:5 (ESV): "She gave birth to a male child, one who is to rule all the nations with a rod of iron, but her child was caught up to God and to his throne." <em>The Lutheran Study Bible</em>, note on Revelation 12:5: "male child. Jesus, God come in the flesh. one who is to rule . . . with a rod of iron. Jesus describes Himself in these terms in His letter to Thyatira (2:27)." In Revelation 2:27, 12:5 and 19:15 the Greek word translated "rule" in the ESV is poimaino, "to shepherd," and at all three places the ESV prints the footnote "Greek shepherd." The ancient Greek translation of the Psalms (the Septuagint) uses the same word in Psalm 2:9: poimaneis autous en rhabdo sidera, hos skeuos kerameos syntripseis autous ("You shall shepherd them with a rod of iron; like a potter's vessel you shall shatter them"); cf. the ESV footnote on "break" in Psalm 2:9: "Revocalization yields (compare Septuagint) You shall rule." Revelation 2:27 (ESV) keeps the breaking: "as when earthen pots are broken in pieces." Revelation 22:16 (ESV): "I am the root and the descendant of David." For the LORD's oath to David, see [7] above.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> Revelation 19:11, 13, 15 (ESV): "Then I saw heaven opened, and behold, a white horse! The one sitting on it is called Faithful and True ... and the name by which he is called is The Word of God. ... From his mouth comes a sharp sword with which to strike down the nations, and he will rule them with a rod of iron." <em>The Lutheran Study Bible</em>, note on Revelation 19:15: "rod of iron. See notes, 2:27; 12:5. ... Significantly, all the imagery in this verse involves judgment." Cf. Isaiah 11:4. On the name: John 1:1, 14 (ESV): "In the beginning was the Word, and the Word was with God, and the Word was God. ... And the Word became flesh and dwelt among us."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> See [13] above: <em>The Lutheran Study Bible</em>, note on Revelation 19:15: "Significantly, all the imagery in this verse involves judgment."</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> Martin Luther, on Psalm 2:9 (1532), as quoted in <em>The Lutheran Study Bible</em>, note on Revelation 19:15: "The tyrants, heretics, and whatever opposes the Word are a potter's vessel. So when it comes to a contest between them, it is impossible for the earthen vessel to prevail over the iron. The iron will break it in small pieces and pound away the potsherds" (<em>Luther's Works</em>, American Edition, 12:66).</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> That John's rod of iron comes from Psalm 2:9 follows <em>The Lutheran Study Bible</em>, note on Revelation 2:27 ("rod of iron. Imagery from Ps 2:8-9, a messianic passage"; see [19] below), and its note on Revelation 19:15 ("See notes, 2:27; 12:5"). That Jesus is therefore the King of Psalm 2:9, who will break the nations in judgment, is the study's own conclusion from the note on Revelation 12:5 (see [12] above).</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> Romans 3:22-24 (ESV): "the righteousness of God through faith in Jesus Christ for all who believe. For there is no distinction: for all have sinned and fall short of the glory of God, and are justified by his grace as a gift, through the redemption that is in Christ Jesus." Augsburg Confession IV: men "are freely justified for Christ's sake, through faith."</li>
    <li id="ref-18"><a href="#cite-18" class="ref-back">&#8617;</a> Revelation 2:18, 26-27 (ESV): "And to the angel of the church in Thyatira write: 'The words of the Son of God ...' ... The one who conquers and who keeps my works until the end, to him I will give authority over the nations, and he will rule them with a rod of iron, as when earthen pots are broken in pieces, even as I myself have received authority from my Father." 1 John 5:4 (ESV): "For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world&#8212;our faith." John's Greek word for "overcomes" (nikao) is the word the ESV translates "conquers" in Revelation 2:26.</li>
    <li id="ref-19"><a href="#cite-19" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em>, note on Revelation 2:27: "rod of iron. Imagery from Ps 2:8-9, a messianic passage. There, however, the Messiah is depicted crushing the disobedient nations. Here, it is His people that do so. Thus, this passage emphasizes that Christians will share in Christ's heavenly reign (cf 2Tm 2:12; Rv 5:10; 20:4, 6)." "A rebel whom God forgives" is the study's own conclusion from Romans 3:9 and Revelation 2:26: the people who will share the reign were once among the rebels the rod of iron breaks.</li>
    <li id="ref-20"><a href="#cite-20" class="ref-back">&#8617;</a> Revelation 19:13, 15 (ESV): "and the name by which he is called is The Word of God. ... From his mouth comes a sharp sword with which to strike down the nations, and he will rule them with a rod of iron." See the Fulfillment, [13]-[16]. Isaiah 11:4 (ESV): "and he shall strike the earth with the rod of his mouth, and with the breath of his lips he shall kill the wicked." <em>The Lutheran Study Bible</em> cross-references Isaiah 11:4 on "rod" in Psalm 2:9; both verses use the same Hebrew word for "rod" (shebet).</li>
    <li id="ref-21"><a href="#cite-21" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em>, note on Revelation 19:15: "Significantly, all the imagery in this verse involves judgment." John 3:18 (ESV): "Whoever believes in him is not condemned, but whoever does not believe is condemned already, because he has not believed in the name of the only Son of God." That the judgment John's vision pictures falls on those who do not believe is the study's own conclusion from John 3:18 and Revelation 19:15. Mark 16:16 (ESV): "Whoever believes and is baptized will be saved, but whoever does not believe will be condemned." John 5:22 (ESV): "The Father judges no one, but has given all judgment to the Son."</li>
    <li id="ref-22"><a href="#cite-22" class="ref-back">&#8617;</a> Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:9, trans. Henry Cole: "Here again the vain dreams of the flesh are to be removed out of the way that no one might imagine that the kingdom of Christ is either founded or preserved by iron or arms; because it is written, that he delighteth not in chariots, nor in horses, nor in the legs of a man, Ps. 20:7; 147:10. And the apostle saith, 2 Cor. 10:4, 'For the weapons of our warfare are not carnal.'" 2 Corinthians 10:4 (ESV): "For the weapons of our warfare are not of the flesh but have divine power to destroy strongholds." That Luther's reading applies the same rod of iron to the Word's work now, beside the judgment John's vision pictures, is the study's own conclusion. Luther, on Psalm 2:9, trans. Cole: "This 'rod,' therefore, is the sacred, holy Gospel of Christ, for this is the sceptre of his kingdom" (see [27]).</li>
    <li id="ref-23"><a href="#cite-23" class="ref-back">&#8617;</a> Luther, on Psalm 2:9, trans. Cole: "Each of these expressions signifies the humbling of the proud by the Word of God, because, he breaks and dashes in pieces when he terrifies and humbles." Luther cites Acts 2:37 here; Acts 2:37 (ESV): "Now when they heard this they were cut to the heart, and said to Peter and the rest of the apostles, 'Brothers, what shall we do?'"</li>
    <li id="ref-24"><a href="#cite-24" class="ref-back">&#8617;</a> Smalcald Articles III.III.2: "This is the hammer, as Jeremiah 23:29 says: Is not My Word like a hammer that breaketh the rock in pieces? This is not activa contritio or manufactured repentance, but passiva contritio [torture of conscience], true sorrow of heart, suffering and sensation of death." Formula of Concord, Solid Declaration V.11: the Spirit of Christ must "through the office of the Law reprove the world of sin" (see [26]).</li>
    <li id="ref-25"><a href="#cite-25" class="ref-back">&#8617;</a> Luther charges false teachers who twist the Word with treating Scripture as "a nose of wax" (on Psalm 2:9, trans. Cole): "And as to some men attributing to the scriptures a nose of wax, and saying that it is a reed that is moveable and to be shaken, that all proceeds from the doings of those, who abuse the Holy Word of God to their own vain and unstable opinions and glosses, making the Word of God to suit all, and so to suit no one."</li>
    <li id="ref-26"><a href="#cite-26" class="ref-back">&#8617;</a> Isaiah 28:21 (ESV): "to do his deed&#8212;strange is his deed! and to work his work&#8212;alien is his work!" Formula of Concord, Solid Declaration V.11: "Therefore the Spirit of Christ must not only comfort, but also through the office of the Law reprove the world of sin, John 16:8, and thus must do in the New Testament, as the prophet says, Is. 28:21, opus alienum, ut faciat opus proprium, that is, He must do the work of another (reprove), in order that He may [afterwards] do His own work, which is to comfort and preach of grace." Luther, on Psalm 2:9 (Cole), cites 1 Samuel 2:6-7 for the same work: "For wherever the carnal man is savingly touched by the Word of God, one thing is felt, and another is wrought, namely, that of 1 Sam. 2:6-7, 'Jehovah killeth and maketh alive; he bringeth down to the grave and bringeth up. He bringeth low, he also lifteth up.'" 1 Samuel 2:6 (ESV): "The LORD kills and brings to life; he brings down to Sheol and raises up."</li>
    <li id="ref-27"><a href="#cite-27" class="ref-back">&#8617;</a> Luther, on Psalm 2:9, trans. Cole: "This 'rod,' therefore, is the sacred, holy Gospel of Christ, for this is the sceptre of his kingdom; as in Ps. 45:6, 'A sceptre of equity is the sceptre of thy kingdom.' And Ps. 110:2, 'Jehovah will send forth the rod of thy strength out of Zion.'" Formula of Concord, Solid Declaration V.3-4: "the term Gospel is not always employed and understood in one and the same sense, but in two ways ... For sometimes it is employed so that there is understood by it the entire doctrine of Christ, our Lord ... and hence comprised in it the explanation of the Law and the proclamation of the favor and grace of God."</li>
    <li id="ref-28"><a href="#cite-28" class="ref-back">&#8617;</a> Luther, on Psalm 2:9, trans. Cole: "It is called 'of iron.' First, as I said, on account of the flesh, to which the law of Christ is most galling, though to the spirit it is most sweet." Luther's "law of Christ" here is the rod he has just called the Gospel of Christ (see [27]). Luther himself cites Isaiah 28:21 (God's strange work and proper work) and 1 Samuel 2:6 on this verse (see [26]), and says that the word of Christ "appears unto the flesh harder" than iron (Cole). Tying "the spirit" to the right spirit God renews (Psalm 51:10), is the study's own conclusion.</li>
    <li id="ref-29"><a href="#cite-29" class="ref-back">&#8617;</a> Romans 3:24 (ESV): "and are justified by his grace as a gift, through the redemption that is in Christ Jesus." That the same Word of Christ that humbles then comforts with the Gospel is the study's own conclusion from the Formula of Concord at [26] and Luther at [27]-[28].</li>
    <li id="ref-30"><a href="#cite-30" class="ref-back">&#8617;</a> Psalm 2:1-2, 7, 9 (ESV): "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed ... The LORD said to me, 'You are my Son; today I have begotten you ... You shall break them with a rod of iron and dash them in pieces like a potter's vessel.'"</li>
    <li id="ref-31"><a href="#cite-31" class="ref-back">&#8617;</a> Luther, on Psalm 2:9, trans. Cole: "And what is the rod of the mouth of Christ but the Word of God"; "Each of these expressions signifies the humbling of the proud by the Word of God." See also [22], [23] and [27].</li>
    <li id="ref-32"><a href="#cite-32" class="ref-back">&#8617;</a> Luther, on Psalm 2:9, trans. Cole: "But the flesh militates against the command, or Word of God, with the greatest indignation, and will not acknowledge it, because it is utterly and in all things contrary to it. And therefore, it receives the word as a rod, and as iron that breaks it in pieces." See also [23]. That Jesus speaks this Word to you now, when you read or hear Scripture, is the study's own conclusion from Luther.</li>
    <li id="ref-33"><a href="#cite-33" class="ref-back">&#8617;</a> That giving reasons, blaming others and thinking of other people are pride against Christ's Word is the study's own conclusion from Luther at [31] and [32]. Luther does not name these acts.</li>
    <li id="ref-34"><a href="#cite-34" class="ref-back">&#8617;</a> 1 Corinthians 15:3 (ESV): "that Christ died for our sins in accordance with the Scriptures"</li>
    <li id="ref-35"><a href="#cite-35" class="ref-back">&#8617;</a> 1 John 1:9 (ESV): "If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."</li>
    <li id="ref-36"><a href="#cite-36" class="ref-back">&#8617;</a> 1 John 2:1-2 (ESV): "But if anyone does sin, we have an advocate with the Father, Jesus Christ the righteous. He is the propitiation for our sins, and not for ours only but also for the sins of the whole world." <em>The Lutheran Study Bible</em> on Revelation 12:5 identifies the one who rules with the rod of iron: "male child. Jesus, God come in the flesh." That Jesus as advocate is the reason you need no defense of your own is the study's own conclusion. On the rod as His Word, see [31].</li>
    <li id="ref-37"><a href="#cite-37" class="ref-back">&#8617;</a> Romans 8:34 (ESV): "Who is to condemn? Christ Jesus is the one who died&#8212;more than that, who was raised&#8212;who is at the right hand of God, who indeed is interceding for us."</li>
  </ol>
</div>
</details>
`
    },
{   label: "Psalm 2:10",
    title: "Be Wise, O Kings",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["leading others", "pride", "refusing to be taught"],
    conditionAngle: "names three sins confessed together in one prayer, for anyone with authority at home or at work: wanting the people under you to honor you instead of God, leaving undone the duty to train the people in your care to honor God, and refusing to learn a truth from God's Word from someone under you &#8212; and points to Jesus, the crucified King on Zion who became a curse for you; the prayer then asks God to forgive you for Jesus' sake, keep and increase in you the wisdom of trusting that King, and make His glory your first care.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:10</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Now therefore, O kings, be wise;<br>be warned, O rulers of the earth.<br><small>(ESV)</small>`],
      KJV: [`Be wise now therefore, O ye kings: be instructed, ye judges of the earth.<br><small>(KJV)</small>`],
      NASB: [`Now therefore, O kings, show discernment;<br>Take warning, O judges of the earth.<br><small>(NASB)</small>`],
      NIV: [`Therefore, you kings, be wise;<br>be warned, you rulers of the earth.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">וְעַתָּה מְלָכִים הַשְׂכִּילוּ הִוָּסְרוּ שֹׁפְטֵי אָרֶץ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },
    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
<span class="tooltip">
    <strong>Now therefore</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְעַתָּה</span>
            <span class="transliteration">(we'attah)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">וְ</span>, "and," plus <span dir="rtl">עַתָּה</span> ('attah), "now." The ESV's "Now therefore" renders this one Hebrew phrase. Here the phrase draws a practical conclusion from what the psalm has said before this verse.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 5:3, "And now, O inhabitants of Jerusalem and men of Judah, judge" &#8212; the same word, followed by the people addressed and a command
        </small>
    </span>
</span>,
<span class="tooltip">
    <strong>O kings</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">מְלָכִים</span>
            <span class="transliteration">(melakhim)</span>
        </span>
        <span class="definition-list">
            Noun, masculine plural, of <span dir="rtl">מֶלֶךְ</span> (melekh), "king," here addressing the kings directly.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Judges 5:3, "Hear, O kings" &#8212; the same plural word, used to address kings directly
        </small>
    </span>
</span>,
<span class="tooltip">
    <strong>be wise</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַשְׂכִּילוּ</span>
            <span class="transliteration">(haskilu)</span>
        </span>
        <span class="definition-list">
            Hiphil imperative, masculine plural, of <span dir="rtl">שָׂכַל</span> (sakal). In the Hiphil stem, and here with no object, the word means "act circumspectly, prudently": to act wisely.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 36:3, "he has ceased to act wisely and do good" &#8212; the same word and stem, again used with no object
        </small>
    </span>
</span>;
<span class="tooltip">
    <strong>be warned</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הִוָּסְרוּ</span>
            <span class="transliteration">(hiwwaseru)</span>
        </span>
        <span class="definition-list">
            Niphal imperative, masculine plural, of <span dir="rtl">יָסַר</span> (yasar), a word for correcting and instructing. In the Niphal stem the word means "let oneself be corrected, admonished." The KJV renders it "be instructed."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 29:19, "By mere words a servant is not disciplined" &#8212; the same word and stem
        </small>
    </span>
</span>,


O
<span class="tooltip">
    <strong>rulers of the earth</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">שֹׁפְטֵי אָרֶץ</span>
            <span class="transliteration">(shophte 'arets)</span>
        </span>
        <span class="definition-list">
            Qal participle, masculine plural construct, of <span dir="rtl">שָׁפַט</span> (shaphat), "to judge," plus <span dir="rtl">אֶרֶץ</span> ('erets), "earth": literally "judges of the earth," which the ESV renders "rulers of the earth." Here the participle carries the sense "act as law-giver, judge, governor."        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 148:11, "Kings of the earth ... and all rulers of the earth!" &#8212; the same two words, beside "kings of the earth"
        </small>
    </span>
</span>.
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Insight</summary>
<p>
<span id="cite-1" class="cite-anchor">Earlier in the psalm, the LORD tells the kings and rulers of the earth, who <span class="tooltip">rose against Him<span class="tooltiptext"><span class="definition-list">In verse 2 the kings of the earth set themselves, and the rulers take counsel together, against the LORD and His Anointed.</span></span></span>, that He has set His King on <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The hill in Jerusalem that the LORD calls His holy hill.</span></span></span>.<sup class="ref"><a href="#ref-1">[1]</a></sup></span> Then, in the <span class="tooltip">decree<span class="tooltiptext"><span class="definition-list">The LORD's words to His King, which the King reports in verses 7-9.</span></span></span>, the LORD promises His King the nations, which the King will break with a <span class="tooltip">rod of iron<span class="tooltiptext"><span class="definition-list">A picture of the strength with which the King will break the rebel nations.</span></span></span>. <span id="cite-2" class="cite-anchor">With the words "Now therefore," the LORD gives the rebellious kings and rulers two commands that follow from His decree about the King: to be wise and to be warned.<sup class="ref"><a href="#ref-2">[2]</a></sup></span> <span id="cite-3" class="cite-anchor">The LORD speaks these commands through the <span class="tooltip">psalmist<span class="tooltiptext"><span class="definition-list">The writer of Psalm 2, who speaks the words of verse 10.</span></span></span>.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
</p>
<p>
<span id="cite-4" class="cite-anchor">Of the two commands, "be warned" in Hebrew is a command to accept correction and instruction.<sup class="ref"><a href="#ref-4">[4]</a></sup></span> <span id="cite-5" class="cite-anchor">The kings and the rulers, whom the psalmist calls in Hebrew the <span class="tooltip">judges of the earth<span class="tooltiptext"><span class="definition-list">The Hebrew words behind the ESV's "rulers of the earth": men who govern and give judgment over the peoples of the earth.</span></span></span>,<sup class="ref"><a href="#ref-5">[5]</a></sup> usually judge others.</span> <span id="cite-6" class="cite-anchor">Yet through the command to be warned, the LORD tells these kings and judges to take a <span class="tooltip">pupil's<span class="tooltiptext"><span class="definition-list">A learner who is taught by a teacher.</span></span></span> place under Him.<sup class="ref"><a href="#ref-6">[6]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Fulfillment</summary>

<p>
<span id="cite-7" class="cite-anchor">With the words "be wise; be warned," the LORD answers the kings and rulers of the earth, who took counsel together against Him and against His <span class="tooltip">Anointed<span class="tooltiptext"><span class="definition-list">The King whom the LORD chose and set apart; the Christ.</span></span></span>.<sup class="ref"><a href="#ref-7">[7]</a></sup></span> <span id="cite-8" class="cite-anchor">The LORD addresses this warning to every reader, because apart from Christ every reader belongs with those plotting kings and rulers.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> <span id="cite-9" class="cite-anchor">Yet no reader can <span class="tooltip">heed<span class="tooltiptext"><span class="definition-list">Listen to and obey.</span></span></span> the LORD's command to be wise by any power of his own, because without the Holy Spirit no person can accept or understand <span class="tooltip">the wisdom God gives<span class="tooltiptext"><span class="definition-list">The wisdom of trusting the crucified Christ as King.</span></span></span>.<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>

<p>
<span id="cite-10" class="cite-anchor">Even David, through whose mouth God spoke this psalm by the <span class="tooltip">Holy Spirit<span class="tooltiptext"><span class="definition-list">God the Holy Spirit, who gave David the words of this psalm.</span></span></span>,<sup class="ref"><a href="#ref-10">[10]</a></sup> needed the correction that the LORD commands the kings and rulers to accept with the words "be warned."</span> <span id="cite-11" class="cite-anchor">For David's sin against <span class="tooltip">Uriah<span class="tooltiptext"><span class="definition-list">A soldier in David's army.</span></span></span>, the LORD sent <span class="tooltip">Nathan<span class="tooltiptext"><span class="definition-list">A prophet in King David's court.</span></span></span> the prophet to correct David.<sup class="ref"><a href="#ref-11">[11]</a></sup></span> <span id="cite-12" class="cite-anchor">When David <span class="tooltip">confessed<span class="tooltiptext"><span class="definition-list">Admitted his sin before the LORD.</span></span></span>, the LORD <span class="tooltip">put away<span class="tooltiptext"><span class="definition-list">Forgave; the LORD no longer held the sin against David.</span></span></span> his sin.<sup class="ref"><a href="#ref-12">[12]</a></sup></span>
</p>

<p>
<span id="cite-13" class="cite-anchor">In Psalm 2 the LORD warns the kings of the earth, but the LORD gives no warning to His King on <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The holy hill in Jerusalem where the LORD set His King.</span></span></span>.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> <span id="cite-14" class="cite-anchor">Because David needed the LORD's correction himself, David is one of the kings the LORD warns and not the King the LORD leaves unwarned.<sup class="ref"><a href="#ref-14">[14]</a></sup></span> <span id="cite-15" class="cite-anchor">The LORD says "Now therefore" right after His decree about the King on Zion. The LORD gives the commands to be wise and to be warned now that He has set that King on Zion. Because David is not the King on Zion, the LORD's "now" points past David to the reign of that King.<sup class="ref"><a href="#ref-15">[15]</a></sup></span>
</p>

<p><em>The Wisdom of the Crucified King</em></p>

<p>
<span id="cite-16" class="cite-anchor">That King on Zion is Christ, who now <span class="tooltip">reigns<span class="tooltiptext"><span class="definition-list">Rules with all authority.</span></span></span> as King over all.<sup class="ref"><a href="#ref-16">[16]</a></sup></span> <span id="cite-17" class="cite-anchor">Yet Christ died in disgrace on a cross, and no king is harder to <span class="tooltip">acknowledge<span class="tooltiptext"><span class="definition-list">Confess and receive as your own King.</span></span></span> than a King who was crucified.<sup class="ref"><a href="#ref-17">[17]</a></sup></span> <span id="cite-18" class="cite-anchor">The apostle Paul preached Christ crucified, a <span class="tooltip">stumbling block<span class="tooltiptext"><span class="definition-list">An offense that makes a person fall away from faith.</span></span></span> to Jews and <span class="tooltip">folly<span class="tooltiptext"><span class="definition-list">Foolishness.</span></span></span> to <span class="tooltip">Gentiles<span class="tooltiptext"><span class="definition-list">People who are not Jews.</span></span></span>.<sup class="ref"><a href="#ref-18">[18]</a></sup></span> <span id="cite-19" class="cite-anchor">Therefore the wisdom the LORD commands in Psalm 2:10 means <span class="tooltip">knowing<span class="tooltiptext"><span class="definition-list">Trusting, by the faith God gives.</span></span></span> that Jesus, who was crucified, is the King who reigns, although human <span class="tooltip">sense<span class="tooltiptext"><span class="definition-list">What a person sees and experiences.</span></span></span> and <span class="tooltip">reason<span class="tooltiptext"><span class="definition-list">Human judgment apart from faith.</span></span></span> resist that knowledge.<sup class="ref"><a href="#ref-19">[19]</a></sup></span>
</p>

<p>
<span id="cite-20" class="cite-anchor">Yet to those whom God <span class="tooltip">calls<span class="tooltiptext"><span class="definition-list">Brings to faith in Christ through the Gospel.</span></span></span>, the crucified Christ is the wisdom of God, and Christ became that <span class="tooltip">wisdom from God<span class="tooltiptext"><span class="definition-list">God's own saving wisdom, given in Christ.</span></span></span> for you.<sup class="ref"><a href="#ref-20">[20]</a></sup></span> <span id="cite-21" class="cite-anchor">God gives you this wisdom of knowing the crucified Jesus as King through the <span class="tooltip">Scriptures<span class="tooltiptext"><span class="definition-list">The Bible, God's written Word.</span></span></span>, which are able to make you "wise for <span class="tooltip">salvation<span class="tooltiptext"><span class="definition-list">Rescue from sin and death through Christ.</span></span></span>" through faith in Christ Jesus.<sup class="ref"><a href="#ref-21">[21]</a></sup></span> <span id="cite-22" class="cite-anchor">The Holy Spirit creates that faith in you by <span class="tooltip">God's Word<span class="tooltiptext"><span class="definition-list">The Scriptures, read and preached.</span></span></span>.<sup class="ref"><a href="#ref-22">[22]</a></sup></span> <span id="cite-23" class="cite-anchor">As the LORD forgave David, God <span class="tooltip">forgives<span class="tooltiptext"><span class="definition-list">Takes away the guilt of sin and no longer holds it against the sinner.</span></span></span> your sins through <span class="tooltip">faith<span class="tooltiptext"><span class="definition-list">Trust in Christ and His promise.</span></span></span> in Christ.<sup class="ref"><a href="#ref-23">[23]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Lessons</summary>

<p>
The LORD commands the kings and <span class="tooltip">judges of the earth<span class="tooltiptext"><span class="definition-list">The Hebrew words behind the ESV's "rulers of the earth": men who govern and give judgment over other people.</span></span></span> to <span class="tooltip">be warned<span class="tooltiptext"><span class="definition-list">To let themselves be corrected and taught.</span></span></span>. <span id="cite-24" class="cite-anchor">The LORD warns these leaders first, because the people under them follow them into error.<sup class="ref"><a href="#ref-24">[24]</a></sup></span> <span id="cite-25" class="cite-anchor">Parents, employers and teachers direct other people as kings do, and the people they direct can follow them into error; the LORD's warning to kings therefore reaches every one of those leaders.<sup class="ref"><a href="#ref-25">[25]</a></sup></span> <span id="cite-26" class="cite-anchor">Yet God's warning may reach a leader through one of the people that leader directs, when God teaches that person a truth from <span class="tooltip">His Word<span class="tooltiptext"><span class="definition-list">The Bible, God's written Word.</span></span></span>.<sup class="ref"><a href="#ref-26">[26]</a></sup></span> If someone you direct shows you from God's Word where you went wrong, test that correction by Scripture, even though you have authority over that person, and if the correction agrees with Scripture, receive it as God's warning to you.
</p>

<p>
<span id="cite-27" class="cite-anchor">In the <span class="tooltip">Lutheran Confessions<span class="tooltiptext"><span class="definition-list">The statements of faith gathered in the Book of Concord, which Confessional Lutheran churches hold as the true teaching of Scripture.</span></span></span>, the Lutheran reformers cite the LORD's command in this psalm that kings and rulers be wise and be warned, and they teach that a king who obeys this command should make advancing <span class="tooltip">God's glory<span class="tooltiptext"><span class="definition-list">The honor due to God as people know, trust and praise Him.</span></span></span> his first care.<sup class="ref"><a href="#ref-27">[27]</a></sup></span> <span id="cite-28" class="cite-anchor">In the <span class="tooltip">Large Catechism<span class="tooltiptext"><span class="definition-list">Luther's longer explanation of the chief parts of the Christian faith, one of the Lutheran Confessions.</span></span></span>, <span class="tooltip">Martin Luther<span class="tooltiptext"><span class="definition-list">The teacher of the Reformation (1483-1546), who wrote both the Large and the Small Catechism.</span></span></span> gives everyone who governs others a duty like the king's duty to advance God's glory: most of all, to train the people in their care to <span class="tooltip">honor and praise God<span class="tooltiptext"><span class="definition-list">To know, trust and worship God and to speak well of Him.</span></span></span>, and God will call every one of those leaders to account.<sup class="ref"><a href="#ref-28">[28]</a></sup></span> <span id="cite-29" class="cite-anchor">Luther wrote the <span class="tooltip">Small Catechism<span class="tooltiptext"><span class="definition-list">Luther's short explanation of the chief parts of the Christian faith, in questions and answers.</span></span></span> to help the <span class="tooltip">head of a household<span class="tooltiptext"><span class="definition-list">The person who leads a home and is responsible for the people who live in it.</span></span></span> train that household to honor God, and teaching the Small Catechism is the duty of every head of a household.<sup class="ref"><a href="#ref-29">[29]</a></sup></span> <span id="cite-30" class="cite-anchor">If you lead a household and have never taught the people in your care the Small Catechism, you have left undone a duty God gives you.<sup class="ref"><a href="#ref-30">[30]</a></sup></span> <span id="cite-31" class="cite-anchor">When the people in your care sin, show them their sin from God's Word, because God gave His Word for correction.<sup class="ref"><a href="#ref-31">[31]</a></sup></span> Teach them one of the Ten Commandments with Luther's explanation of that commandment.
</p>

<p>
<span id="cite-32" class="cite-anchor">Every leader has failed to keep God's command to train others to honor Him, and every such failure is sin.<sup class="ref"><a href="#ref-32">[32]</a></sup></span> <span id="cite-33" class="cite-anchor">Yet Jesus, the King on <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The holy hill in Jerusalem where the LORD set His King.</span></span></span>, carried our sins in His own body when He died on the cross.<sup class="ref"><a href="#ref-33">[33]</a></sup></span> God <span class="tooltip">forgives<span class="tooltiptext"><span class="definition-list">Takes away the guilt of sin and no longer holds it against the sinner.</span></span></span> your sins for Jesus' sake. <span id="cite-34" class="cite-anchor">You were straying like a sheep, but through <span class="tooltip">faith<span class="tooltiptext"><span class="definition-list">Trust in Christ and His promise.</span></span></span> you have returned to Jesus, the <span class="tooltip">Shepherd and Overseer<span class="tooltiptext"><span class="definition-list">The one who guards, guides and cares for your soul as a shepherd cares for his sheep.</span></span></span> of your soul.<sup class="ref"><a href="#ref-34">[34]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Prayer</summary>

<p>
<span id="cite-35" class="cite-anchor">Father, You set Your Son Jesus as King on <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The holy hill in Jerusalem where You set Your King.</span></span></span>, and now You command the kings and rulers of the earth to be wise and to <span class="tooltip">be warned<span class="tooltiptext"><span class="definition-list">To let themselves be corrected and taught.</span></span></span>.<sup class="ref"><a href="#ref-35">[35]</a></sup></span> <span id="cite-36" class="cite-anchor">You gave me authority over people at home or at work, as You gave the kings their authority.<sup class="ref"><a href="#ref-36">[36]</a></sup></span> <span id="cite-37" class="cite-anchor">Yet when the people under me obey me, I have wanted them to honor me instead of You.<sup class="ref"><a href="#ref-37">[37]</a></sup></span> <span id="cite-38" class="cite-anchor">I also have not trained the people under me to <span class="tooltip">honor and praise You<span class="tooltiptext"><span class="definition-list">To know, trust and worship You and to speak well of You.</span></span></span>.<sup class="ref"><a href="#ref-38">[38]</a></sup></span> <span id="cite-39" class="cite-anchor">And when someone under me showed me a truth from <span class="tooltip">Your Word<span class="tooltiptext"><span class="definition-list">The Bible, Your written Word.</span></span></span>, I would not learn that truth from that person, because I treated myself as a teacher who needs no teaching.<sup class="ref"><a href="#ref-39">[39]</a></sup></span> Therefore Your <span class="tooltip">Law<span class="tooltiptext"><span class="definition-list">Your commands, which show me my sin.</span></span></span> condemns me for all my sin, including my wish to be honored instead of You and my refusal to be taught. <span id="cite-40" class="cite-anchor">Yet Jesus, the King on Zion, became a <span class="tooltip">curse<span class="tooltiptext"><span class="definition-list">Your sentence of condemnation on the sinner.</span></span></span> for me on the cross and <span class="tooltip">redeemed<span class="tooltiptext"><span class="definition-list">Set free.</span></span></span> me from the curse of Your Law.<sup class="ref"><a href="#ref-40">[40]</a></sup></span> Forgive me <span class="tooltip">for Jesus' sake<span class="tooltiptext"><span class="definition-list">Because of what Jesus has done for me.</span></span></span>. <span id="cite-41" class="cite-anchor">You command the kings to be wise, and Christ Jesus became <span class="tooltip">wisdom from God<span class="tooltiptext"><span class="definition-list">The wisdom that saves me, which You give me in Christ.</span></span></span> for me.<sup class="ref"><a href="#ref-41">[41]</a></sup></span> <span id="cite-42" class="cite-anchor">Therefore, by Your Holy Spirit through Your Word, keep and increase in me the wisdom of trusting the crucified Jesus as my King.<sup class="ref"><a href="#ref-42">[42]</a></sup></span> <span id="cite-43" class="cite-anchor">Instead of my own honor, make Your glory my first care toward the people You placed under my authority at home or at work.<sup class="ref"><a href="#ref-43">[43]</a></sup></span> <span id="cite-44" class="cite-anchor">I would not be taught, yet You promise that Your people will all be taught by You, and everyone who has heard and learned from You comes to Jesus.<sup class="ref"><a href="#ref-44">[44]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Psalm 2:5-6 (ESV): "Then he will speak to them in his wrath, and terrify them in his fury, saying, 'As for me, I have set my King on Zion, my holy hill.'"</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Psalm 2:10, Hebrew we'attah, "and now" (Strong's H6258). Brown-Driver-Briggs Hebrew lexicon, sense 2b: "drawing a conclusion, especially a practical one" (it cites Psalm 2:10).</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Treatise on the Power and Primacy of the Pope 54: "as God expressly exhorts kings, Ps. 2:10: Be wise, now, therefore, O ye kings; be instructed, ye judges of the earth." Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:10, trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, vol. 1, p. 92: "Having given a description of the kingdom of Christ, he now subjoins a faithful, holy, and wise exhortation." Ibid., p. 93: "the benign and blessed Spirit ... admonishes."</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> Psalm 2:10, Hebrew hiwwaseru, from yasar (Strong's H3256), "to correct, instruct." Brown-Driver-Briggs Hebrew lexicon, Niphal: "let oneself be corrected, admonished." KJV: "be instructed."</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> Psalm 2:10, Hebrew shophte 'arets, "judges of the earth": a participle of shaphat, "to judge, govern" (Strong's H8199); ESV "rulers of the earth." The "rulers" of verse 2 are rozenim (Strong's H7336), a different Hebrew word.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 92: "to bring them down to the rank of pupils, after such a long habit of ruling and teaching." That the kings and judges of the earth are told to take a pupil's place is the study's own conclusion from the Hebrew word at [4], the Hebrew title at [5], and Luther.</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> Psalm 2:1-2 (ESV): "Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying,"</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Romans 3:9 (ESV): "What then? Are we Jews any better off? No, not at all. For we have already charged that all, both Jews and Greeks, are under sin," That every reader apart from Christ belongs with the plotting kings and rulers of Psalm 2:1-2, and that the warning of Psalm 2:10 is therefore spoken to every reader, is the study's own conclusion from Psalm 2:1-2 and Romans 3:9.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> 1 Corinthians 2:12 (ESV): "Now we have received not the spirit of the world, but the Spirit who is from God, that we might understand the things freely given us by God." 1 Corinthians 2:14 (ESV): "The natural person does not accept the things of the Spirit of God, for they are folly to him, and he is not able to understand them because they are spiritually discerned." Martin Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:10, trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, vol. 1, p. 96: "For the natural man understandeth not the things of God, 1 Cor. 2:14." Formula of Concord, Solid Declaration II 7: "in spiritual and divine things the intellect, heart, and will of the unregenerate man are utterly unable, by their own natural powers, to understand, believe, accept, think, will, begin, effect, do, work, or concur in working anything." SD II 9: even the most learned "cannot from their own powers perceive, apprehend, understand, or believe" the Gospel. SD II 12: "the Scriptures deny to the intellect, heart, and will of the natural man all aptness, skill, capacity, and ability to think, to understand ... anything good and right in spiritual things as of himself."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> Acts 4:24-25 (ESV): "And when they heard it, they lifted their voices together to God and said, 'Sovereign Lord, who made the heaven and the earth and the sea and everything in them, who through the mouth of our father David, your servant, said by the Holy Spirit, "Why did the Gentiles rage, and the peoples plot in vain?"'" On "be warned" (Hebrew hiwwaseru, from yasar), "let oneself be corrected, admonished": see the Word Analysis on "be warned."</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> 2 Samuel 12:1, 7 (ESV): "And the LORD sent Nathan to David. ... Nathan said to David, 'You are the man! Thus says the LORD, the God of Israel ...'"</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> 2 Samuel 12:13 (ESV): "David said to Nathan, 'I have sinned against the LORD.' And Nathan said to David, 'The LORD also has put away your sin; you shall not die.'"</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> Psalm 2:6-8 (ESV): "As for me, I have set my King on Zion, my holy hill. I will tell of the decree: The LORD said to me, 'You are my Son; today I have begotten you. Ask of me, and I will make the nations your heritage ...'" Psalm 2:10 (ESV): "Now therefore, O kings, be wise; be warned, O rulers of the earth." Hebrews 4:15 (ESV), of Jesus: "one who in every respect has been tempted as we are, yet without sin."</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> That David, a king whom the LORD corrected and forgave, is one of the kings the LORD warns and is not the King of Psalm 2:6 is the study's own conclusion from Psalm 2:6-10; 2 Samuel 12:1, 7, 13; and Acts 4:25.</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94: "And mark the force of the adverb 'now.' 'Now,' saith the prophet, that Christ is appointed king of all." Psalm 2:10, Hebrew we'attah, "and now": see the Word Analysis on "Now therefore." That the LORD gives the commands of Psalm 2:10 now that He has set His King on Zion, in a time after David, is the study's own conclusion from Luther and [13]-[14].</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94 (see [15]): "Christ is appointed king of all." For Jesus as the King the LORD set on Zion, see the Psalm 2:6 Fulfillment.</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94: "It will be the most difficult thing possible to acknowledge him King who died such a desperate and ignominious death." Luther names a second hindrance, p. 95: "He sets before you the cross and death."</li>
    <li id="ref-18"><a href="#cite-18" class="ref-back">&#8617;</a> 1 Corinthians 1:23 (ESV): "but we preach Christ crucified, a stumbling block to Jews and folly to Gentiles," Luther cites the same text at the same place, trans. Cole, vol. 1, p. 94: "This is the height of foolishness to the Gentiles and a stumbling-block to the Jews." See also 1 Corinthians 2:8 (ESV): "None of the rulers of this age understood this, for if they had, they would not have crucified the Lord of glory." Acts 13:27 (ESV): "For those who live in Jerusalem and their rulers, because they did not recognize him nor understand the utterances of the prophets, which are read every Sabbath, fulfilled them by condemning him."</li>
    <li id="ref-19"><a href="#cite-19" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94: "For sense strongly resists such a faith, reason abhors it, experience denies it, and there is no example to support it." Luther, p. 95, on "be wise": "this understanding ... is faith itself." That the wisdom Psalm 2:10 commands is to know the crucified Jesus as the reigning King is the study's own conclusion from Luther at [15] and [17] and 1 Corinthians 1:23.</li>
    <li id="ref-20"><a href="#cite-20" class="ref-back">&#8617;</a> 1 Corinthians 1:24 (ESV): "but to those who are called, both Jews and Greeks, Christ the power of God and the wisdom of God." 1 Corinthians 1:30 (ESV): "And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption,"</li>
    <li id="ref-21"><a href="#cite-21" class="ref-back">&#8617;</a> 2 Timothy 3:15 (ESV), Paul writing to Timothy: "and how from childhood you have been acquainted with the sacred writings, which are able to make you wise for salvation through faith in Christ Jesus." The link between 2 Timothy 3:15 and Psalm 2:10 is the study's own; The Lutheran Study Bible gives no cross-references on Psalm 2:10.</li>
    <li id="ref-22"><a href="#cite-22" class="ref-back">&#8617;</a> Formula of Concord, Solid Declaration II 26: the Holy Ghost "opens the understanding and heart to understand the Scriptures"; "He works faith ... Eph. 2:8: It is the gift of God." SD II 71: the Holy Ghost "through preaching and meditation upon His Word kindles in us faith."</li>
    <li id="ref-23"><a href="#cite-23" class="ref-back">&#8617;</a> Ephesians 1:7 (ESV): "In him we have redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace," Ephesians 2:8 (ESV): "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God," For David, see [12].</li>
    <li id="ref-24"><a href="#cite-24" class="ref-back">&#8617;</a> Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:10, trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, vol. 1, p. 93: the Spirit "admonishes first these in a friendly and fatherly manner, that they follow not their own inclination but that they be more docile to be taught, since they direct not their own affairs, but those of their subjects, and because when they fall into error they bring all their people with them into misfortune." Matthew 15:14 (ESV): "Let them alone; they are blind guides. And if the blind lead the blind, both will fall into a pit."</li>
    <li id="ref-25"><a href="#cite-25" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 141: "For all authority flows and is propagated from the authority of parents." 142: "all whom we call masters are in the place of parents and must derive their power and authority to govern from them. Hence also they are all called fathers in the Scriptures." 142: "So also they called their national rulers and overlords patres patriae, that is, fathers of the entire country." 150: "obedience to civil government, which (as we have said) is all embraced in the estate of fatherhood and extends farthest of all relations." Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 92: the prophet seeks "to bring down kings, judges of the earth, masters, rulers, teachers, and popes ... to the rank of pupils." The list of examples is illustrative. That the people under parents, employers and teachers follow them into error applies Luther's words at [24] to those leaders.</li>
    <li id="ref-26"><a href="#cite-26" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94: "every lowest hearer be left free to judge what the higher person advances in those things which pertain unto faith, as far as the law of God will allow"; "God is wont to reveal unto the lowest what he does not deign to reveal unto the highest." Luther speaks of hearers and priests in the church; applying his words to households and workplaces is the study's own application. On the proud who refuse to be taught (p. 93), Luther cites John 9:34 (ESV): "They answered him, 'You were born in utter sin, and would you teach us?' And they cast him out."</li>
    <li id="ref-27"><a href="#cite-27" class="ref-back">&#8617;</a> <em>The Lutheran Study Bible</em>, note on Psalm 2:10: "It should be the first care of kings to advance God's glory" (Tr 54). Treatise on the Power and Primacy of the Pope 54: kings and princes "ought to guard the interests of the Church, and to see to it that errors be removed and consciences be healed [rightly instructed], as God expressly exhorts kings, Ps. 2:10: Be wise, now, therefore, O ye kings; be instructed, ye judges of the earth. For it should be the first care of kings [and great lords] to advance the glory of God."</li>
    <li id="ref-28"><a href="#cite-28" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 168: "they should consider that they are under obligations of obedience to God; and that, first of all, they should earnestly and faithfully discharge their office, not only to support and provide for the bodily necessities of their children, servants, subjects, etc., but, most of all, to train them to the honor and praise of God." Large Catechism, Fourth Commandment 169: "Therefore do not think that this is left to your pleasure and arbitrary will, but that it is a strict command and injunction of God, to whom also you must give account for it."</li>
    <li id="ref-29"><a href="#cite-29" class="ref-back">&#8617;</a> Small Catechism, headings to the Ten Commandments and the Creed: "As the head of the family should teach them in a simple way to his household"; "As the head of the family should teach it in a simple way to his household." Table of Duties, "For Parents": "Ye fathers, provoke not your children to wrath, but bring them up in the nurture and admonition of the Lord. Eph. 6:4." Large Catechism, Short Preface 4: "it is the duty of every father of a family to question and examine his children and servants at least once a week." Ephesians 6:4 (ESV): "Fathers, do not provoke your children to anger, but bring them up in the discipline and instruction of the Lord." See also Large Catechism 168-169 at [28].</li>
    <li id="ref-30"><a href="#cite-30" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 169: "Therefore do not think that this is left to your pleasure and arbitrary will, but that it is a strict command and injunction of God, to whom also you must give account for it." Small Catechism, heading to the Ten Commandments: "As the head of the family should teach them in a simple way to his household." That a head of a household who has never taught the Small Catechism has left this duty undone is the study's own application of these words. See also [28].</li>
    <li id="ref-31"><a href="#cite-31" class="ref-back">&#8617;</a> 2 Timothy 3:16 (ESV): "All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness, . . ."</li>
    <li id="ref-32"><a href="#cite-32" class="ref-back">&#8617;</a> Ecclesiastes 7:20 (ESV): "Surely there is not a righteous man on earth who does good and never sins." That every leader has failed to keep the duty of Large Catechism 168 (see [28]) is the study's own application of Ecclesiastes 7:20.</li>
    <li id="ref-33"><a href="#cite-33" class="ref-back">&#8617;</a> 1 Peter 2:24 (ESV): "He himself bore our sins in his body on the tree, that we might die to sin and live to righteousness. By his wounds you have been healed." Psalm 2:6 (ESV): "As for me, I have set my King on Zion, my holy hill."</li>
    <li id="ref-34"><a href="#cite-34" class="ref-back">&#8617;</a> 1 Peter 2:25 (ESV): "For you were straying like sheep, but have now returned to the Shepherd and Overseer of your souls."</li>
    <li id="ref-35"><a href="#cite-35" class="ref-back">&#8617;</a> Psalm 2:6 (ESV): "As for me, I have set my King on Zion, my holy hill." Psalm 2:7 (ESV): "... The LORD said to me, 'You are my Son; today I have begotten you.'" Psalm 2:10 (ESV): "Now therefore, O kings, be wise; be warned, O rulers of the earth." On "be warned" (Hebrew hiwwaseru, from yasar), "let oneself be corrected, admonished": see the Word Analysis on "be warned."</li>
    <li id="ref-36"><a href="#cite-36" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 141: "For all authority flows and is propagated from the authority of parents." 142: "all whom we call masters are in the place of parents and must derive their power and authority to govern from them." 150: "obedience to civil government, which (as we have said) is all embraced in the estate of fatherhood and extends farthest of all relations." 168 (see [37]): God assigns "to them this honor, that is, power and authority to govern." Luther, <em>Operationes in Psalmos</em> (1519-21), on Psalm 2:10, trans. Henry Cole, <em>Luther's Commentary on the First Twenty-Two Psalms</em>, vol. 1, p. 92: the prophet seeks "to bring down kings, judges of the earth, masters, rulers, teachers, and popes ... to the rank of pupils." Home and work are examples. That the LORD's warning to kings reaches the person praying is the study's own application of these words.</li>
    <li id="ref-37"><a href="#cite-37" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 168: "nor does He assign to them this honor, that is, power and authority to govern, that they should have themselves worshiped." Treatise on the Power and Primacy of the Pope 54: "For it should be the first care of kings [and great lords] to advance the glory of God."</li>
    <li id="ref-38"><a href="#cite-38" class="ref-back">&#8617;</a> Large Catechism, Fourth Commandment 168: "but, most of all, to train them to the honor and praise of God." 169: "Therefore do not think that this is left to your pleasure and arbitrary will, but that it is a strict command and injunction of God, to whom also you must give account for it."</li>
    <li id="ref-39"><a href="#cite-39" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 92: kings "being inflated with both their title and their office to instruct the people ... considering all others fools, and ignorant, and standing in need of being taught and instructed themselves." p. 93: the proud "have always in their mouths that of John 9:34, 'Dost thou teach us?'" John 9:34 (ESV): "They answered him, 'You were born in utter sin, and would you teach us?' And they cast him out." p. 94: "God is wont to reveal unto the lowest what he does not deign to reveal unto the highest." Luther speaks of hearers and priests in the church; applying his words to homes and workplaces is the study's own application.</li>
    <li id="ref-40"><a href="#cite-40" class="ref-back">&#8617;</a> Galatians 3:13 (ESV): "Christ redeemed us from the curse of the law by becoming a curse for us&#8212;for it is written, 'Cursed is everyone who is hanged on a tree'&#8212;" Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 94: "Christ, who was crucified by you, who died and was condemned, and even accursed, according to the law of Moses." The sins the prayer names here, the wish to be honored instead of God and the refusal to be taught, are examples of the sin the Law condemns.</li>
    <li id="ref-41"><a href="#cite-41" class="ref-back">&#8617;</a> 1 Corinthians 1:30 (ESV): "And because of him you are in Christ Jesus, who became to us wisdom from God, righteousness and sanctification and redemption,"</li>
    <li id="ref-42"><a href="#cite-42" class="ref-back">&#8617;</a> Luther, on Psalm 2:10, trans. Cole, vol. 1, p. 95: "this understanding is not that concerning which philosophers dispute, but is faith itself." p. 94: "It will be the most difficult thing possible to acknowledge him King who died such a desperate and ignominious death." 2 Timothy 3:15 (ESV): the sacred writings "are able to make you wise for salvation through faith in Christ Jesus." Formula of Concord, Solid Declaration II 71: the Holy Ghost "through preaching and meditation upon His Word kindles in us faith." SD II 16: "we should pray Him without ceasing that through the same spirit and His grace, by means of the daily exercise of reading and practising God's Word, He would preserve in us faith and His heavenly gifts, strengthen us from day to day, and keep us to the end."</li>
    <li id="ref-43"><a href="#cite-43" class="ref-back">&#8617;</a> Treatise 54 (see [37]): "it should be the first care of kings [and great lords] to advance the glory of God." Large Catechism, Fourth Commandment 168 (see [38]) gives everyone who governs others a duty like the king's. Asking for this first care toward the people under the person praying is the study's own application.</li>
    <li id="ref-44"><a href="#cite-44" class="ref-back">&#8617;</a> John 6:45 (ESV): "It is written in the Prophets, 'And they will all be taught by God.' Everyone who has heard and learned from the Father comes to me&#8212;" Isaiah 54:13 (ESV), the prophet's words that John 6:45 cites, and which Luther also cites on Psalm 2:10 (trans. Cole, vol. 1, p. 94): "All your children shall be taught by the LORD, and great shall be the peace of your children."</li>
  </ol>
</div>
</details>
`
    },
{   label: "Psalm 2:11",
    title: "Serve the LORD with Fear",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Synonymous",
    conditions: ["fear", "false security", "need for forgiveness"],
    conditionAngle: "names not serving God with fear on a hard day, doing what He forbids and failing to do what He commands because you fear what a person can do to you more than you fear God, and rejoicing without trembling on a good day by trusting what you have instead of God &#8212; and points to Jesus, who died for your sins and delivered you from slavery to the fear of death; the prayer then asks God to forgive you for Jesus' sake and keep you fearing, loving and trusting Him above all, commends you into His hands, and ends serving Him and rejoicing in Him.",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:11</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Serve the LORD with fear,<br>and rejoice with trembling.<br><small>(ESV)</small>`],
      KJV: [`Serve the LORD with fear, and rejoice with trembling.<br><small>(KJV)</small>`],
      NASB: [`Serve the LORD with reverence<br>And rejoice with trembling.<br><small>(NASB)</small>`],
      NIV: [`Serve the LORD with fear<br>and celebrate his rule with trembling.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">עִבְדוּ אֶת־יְהוָה בְּיִרְאָה וְגִילוּ בִּרְעָדָה</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },
    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
<span class="tooltip">
    <strong>Serve</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עִבְדוּ</span>
            <span class="transliteration">('ivdu)</span>
        </span>
        <span class="definition-list">
            Qal imperative, masculine plural, of <span dir="rtl">עָבַד</span> ('abad), "work, serve."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 100:2, "Serve the LORD with gladness!" &#8212; the same command and stem, also with the LORD as its object and followed by "with" and a noun
        </small>
    </span>
</span>
the
<span class="tooltip">
    <strong>LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God &#8212; I AM / He Who Is.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>with fear</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּיִרְאָה</span>
            <span class="transliteration">(beyir'ah)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">בְּ</span>, "with," plus <span dir="rtl">יִרְאָה</span> (yir'ah), a feminine singular noun meaning "fear." When God is the one feared, the word can also mean "reverence."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 34:11, "I will teach you the fear of the LORD" &#8212; the same noun
        </small>
    </span>
</span>,
<span class="tooltip">
    <strong>and rejoice</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְגִילוּ</span>
            <span class="transliteration">(wegilu)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">וְ</span>, "and," plus the Qal imperative, masculine plural, of <span dir="rtl">גִּיל</span> (gil), "rejoice."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 65:18, "But be glad and rejoice forever in that which I create" &#8212; "rejoice" is the same form
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>with trembling</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בִּרְעָדָה</span>
            <span class="transliteration">(bir'adah)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">בְּ</span>, "with," plus <span dir="rtl">רְעָדָה</span> (re'adah), a feminine singular noun meaning "trembling," a shudder.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 48:6, "Trembling took hold of them there" &#8212; the same noun
        </small>
    </span>
</span>.
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Insight</summary>
<p>
<span id="cite-1" class="cite-anchor">Through the psalmist, the LORD commands the kings and rulers of the earth to serve Him with fear and to "rejoice with trembling."<sup class="ref"><a href="#ref-1">[1]</a></sup></span> <span id="cite-2" class="cite-anchor">Earlier in the psalm, the kings and rulers of the earth set themselves against the LORD and His <span class="tooltip">Anointed<span class="tooltiptext"><span class="definition-list">The King whom the LORD chose and set apart; the Christ.</span></span></span>.<sup class="ref"><a href="#ref-2">[2]</a></sup></span> <span id="cite-3" class="cite-anchor">God holds them in <span class="tooltip">derision<span class="tooltiptext"><span class="definition-list">Scorn for their plot.</span></span></span> and will speak to them in His <span class="tooltip">wrath<span class="tooltiptext"><span class="definition-list">A picture of the LORD's judgment against the rebels.</span></span></span>.<sup class="ref"><a href="#ref-3">[3]</a></sup></span> <span id="cite-4" class="cite-anchor">Yet these rebellious kings and rulers are the only people in Psalm 2 whom the LORD commands to rejoice.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Fulfillment</summary>

<p>
In Psalm 2:11 the LORD commands the kings of the earth to serve Him with fear. <span id="cite-5" class="cite-anchor">To fear the LORD means to <span class="tooltip">revere<span class="tooltiptext"><span class="definition-list">Honor the LORD with awe as the holy God.</span></span></span> the LORD and to <span class="tooltip">trust<span class="tooltiptext"><span class="definition-list">Rely on the LORD and His promises.</span></span></span> in Him.<sup class="ref"><a href="#ref-5">[5]</a></sup></span> <span id="cite-6" class="cite-anchor">Apart from Christ, every reader lacks this fear of the LORD and this trust in the LORD, and that lack is itself <span class="tooltip">sin<span class="tooltiptext"><span class="definition-list">A wrong against God that condemns the sinner before Him.</span></span></span>.<sup class="ref"><a href="#ref-6">[6]</a></sup></span> <span id="cite-7" class="cite-anchor">Every reader without that fear and trust is therefore among those who <span class="tooltip">disobey<span class="tooltiptext"><span class="definition-list">Refuse to listen to and do what God commands.</span></span></span> the LORD, and the LORD in His <span class="tooltip">righteousness<span class="tooltiptext"><span class="definition-list">Perfect justice in all He does.</span></span></span> makes all who disobey Him tremble.<sup class="ref"><a href="#ref-7">[7]</a></sup></span>
</p>

<p>
Even Israel's own king had to learn this fear of the LORD. <span id="cite-8" class="cite-anchor">In the <span class="tooltip">Law of Moses<span class="tooltiptext"><span class="definition-list">The commands God gave Israel through Moses.</span></span></span>, the LORD required the king to read God's Law all the days of his life, in order that the king would learn the fear of the LORD and his heart would not be <span class="tooltip">lifted up<span class="tooltiptext"><span class="definition-list">Raised in pride.</span></span></span> above his fellow Israelites.<sup class="ref"><a href="#ref-8">[8]</a></sup></span> <span id="cite-9" class="cite-anchor">Centuries later, <span class="tooltip">Uzziah<span class="tooltiptext"><span class="definition-list">A king of Judah in the 700s BC.</span></span></span>, a king of David's line, was instructed in the fear of God by <span class="tooltip">Zechariah<span class="tooltiptext"><span class="definition-list">A teacher in Uzziah's day; not Zechariah the prophet, who lived centuries later.</span></span></span>.<sup class="ref"><a href="#ref-9">[9]</a></sup></span> <span id="cite-10" class="cite-anchor">Yet when Uzziah was strong, his heart was lifted up in the pride the Law of Moses had warned against, and he was <span class="tooltip">unfaithful<span class="tooltiptext"><span class="definition-list">Disloyal; Uzziah broke faith with the LORD by entering the temple to burn incense, a duty God gave only to the priests.</span></span></span> to the LORD his God.<sup class="ref"><a href="#ref-10">[10]</a></sup></span> Even Uzziah, who had been taught the fear of God, did not keep the fear that Psalm 2:11 commands the kings of the earth. <span id="cite-11" class="cite-anchor">Therefore Israel still needed a King who would keep the fear of the LORD.<sup class="ref"><a href="#ref-11">[11]</a></sup></span>
</p>

<p><em>The King Who Delights in the Fear of the LORD</em></p>

<p>
Through the prophet <span class="tooltip">Isaiah<span class="tooltiptext"><span class="definition-list">A prophet in Judah from the days of King Uzziah.</span></span></span>, the LORD promised the King who would keep the fear of the LORD. <span id="cite-12" class="cite-anchor">Isaiah foretold that this King would <span class="tooltip">come from the family of Jesse<span class="tooltiptext"><span class="definition-list">Isaiah's picture is a new shoot growing from the stump of a cut-down tree: a descendant rising from Jesse's family.</span></span></span>, David's father, and that <span class="tooltip">the Spirit of the LORD<span class="tooltiptext"><span class="definition-list">God the Holy Spirit.</span></span></span> would <span class="tooltip">rest on Him<span class="tooltiptext"><span class="definition-list">Remain on Him, in His human nature.</span></span></span> and give Him knowledge of the LORD and the fear of the LORD.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> <span id="cite-13" class="cite-anchor">Isaiah also wrote that this King would delight in the fear of the LORD.<sup class="ref"><a href="#ref-13">[13]</a></sup></span> <span id="cite-14" class="cite-anchor">In his letter to the Romans, the apostle Paul quotes Isaiah's promise that a <span class="tooltip">descendant of Jesse<span class="tooltiptext"><span class="definition-list">Paul's words are "the root of Jesse," Isaiah's name for the same descendant.</span></span></span> would rise to rule the <span class="tooltip">nations<span class="tooltiptext"><span class="definition-list">The peoples of the world who are not Israel, also called the Gentiles.</span></span></span>, and Paul reveals that this descendant is Christ.<sup class="ref"><a href="#ref-14">[14]</a></sup></span> <span id="cite-15" class="cite-anchor">Therefore Christ, the King of the nations, is the King who delights in the fear of the LORD that Psalm 2:11 commands.<sup class="ref"><a href="#ref-15">[15]</a></sup></span>
</p>

<p>
<span id="cite-16" class="cite-anchor">Christ kept God's Law <span class="tooltip">in your place<span class="tooltiptext"><span class="definition-list">Instead of you, as your substitute.</span></span></span>, including the <span class="tooltip">First Commandment<span class="tooltiptext"><span class="definition-list">"You shall have no other gods."</span></span></span>'s call to "fear, love, and trust in God above all things," and in this way Christ kept for you the fear of the LORD that Psalm 2:11 commands and that you lack; through faith, God <span class="tooltip">counts<span class="tooltiptext"><span class="definition-list">Reckons; God declares Christ's obedience to be yours.</span></span></span> Christ's obedience to you as your righteousness.<sup class="ref"><a href="#ref-16">[16]</a></sup></span> <span id="cite-17" class="cite-anchor">And while you were God's <span class="tooltip">enemy<span class="tooltiptext"><span class="definition-list">One opposed to God.</span></span></span>, you were <span class="tooltip">reconciled<span class="tooltiptext"><span class="definition-list">Brought back into peace with God.</span></span></span> to God by the death of His Son.<sup class="ref"><a href="#ref-17">[17]</a></sup></span>
</p>

<p>
<span id="cite-18" class="cite-anchor">Through faith in Christ, God's <span class="tooltip">mercy<span class="tooltiptext"><span class="definition-list">God's undeserved kindness to sinners.</span></span></span> makes you, once His enemy, His <span class="tooltip">subject<span class="tooltiptext"><span class="definition-list">One who belongs to the King and lives under His rule.</span></span></span>, and God's mercy causes His subjects to rejoice.<sup class="ref"><a href="#ref-18">[18]</a></sup></span> <span id="cite-19" class="cite-anchor">God's mercy in Christ is the reason the LORD commands the rebellious kings and rulers of the earth in Psalm 2:11 to rejoice.<sup class="ref"><a href="#ref-19">[19]</a></sup></span> <span id="cite-20" class="cite-anchor">The LORD gave the command to rejoice centuries before Christ was born, died and rose again, events you now know from the Gospels.<sup class="ref"><a href="#ref-20">[20]</a></sup></span> <span id="cite-21" class="cite-anchor">Yet the kings had reason to trust the Christ whom God had promised and to rejoice in that promised Christ, as Abraham, who saw what God had promised only from far off, rejoiced to see Christ's day.<sup class="ref"><a href="#ref-21">[21]</a></sup></span> <span id="cite-22" class="cite-anchor">Because of Christ, you rejoice in God's mercy, yet the trembling that Psalm 2:11 commands remains in you in this life, because your <span class="tooltip">sinful nature<span class="tooltiptext"><span class="definition-list">The sin that still clings to you in this life and works against God's will.</span></span></span> still rebels against God.<sup class="ref"><a href="#ref-22">[22]</a></sup></span> <span id="cite-23" class="cite-anchor">Before God you cannot <span class="tooltip">boast<span class="tooltiptext"><span class="definition-list">Claim honor before God for what you have done.</span></span></span> about your own works, least of all about your salvation, and through the apostle Paul God commands fear and trembling for your whole life, in order to keep your sinful nature <span class="tooltip">subdued<span class="tooltiptext"><span class="definition-list">Held down and kept under control.</span></span></span> while you serve Him and your neighbor.<sup class="ref"><a href="#ref-23">[23]</a></sup></span> <span id="cite-24" class="cite-anchor">God, who <span class="tooltip">forgave<span class="tooltiptext"><span class="definition-list">Took away the guilt of your sins and no longer holds them against you.</span></span></span> your sins for Christ's sake, works in you both the desire and the doing of what pleases Him, including service to the LORD with fear and joy with trembling.<sup class="ref"><a href="#ref-24">[24]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Lessons</summary>

<p>
<span id="cite-25" class="cite-anchor">In this psalm the LORD commands the kings of the earth to <span class="tooltip">serve Him with fear<span class="tooltiptext"><span class="definition-list">To obey the LORD as your God, in deep awe of Him.</span></span></span>, and His command reaches <span class="tooltip">you<span class="tooltiptext"><span class="definition-list">You, the reader.</span></span></span> as well.<sup class="ref"><a href="#ref-25">[25]</a></sup></span> <span id="cite-26" class="cite-anchor">Jesus teaches that no one can serve two <span class="tooltip">masters<span class="tooltiptext"><span class="definition-list">Whoever or whatever a person obeys and lives for.</span></span></span>, and serving the LORD therefore leaves no room to serve yourself, your <span class="tooltip">pleasure<span class="tooltiptext"><span class="definition-list">Enjoyment you love more than God.</span></span></span> or your money.<sup class="ref"><a href="#ref-26">[26]</a></sup></span> <span id="cite-27" class="cite-anchor">Yet serving your <span class="tooltip">neighbor<span class="tooltiptext"><span class="definition-list">Any person God puts near you, at home, at work or in need.</span></span></span> in love is part of serving the LORD, because the LORD Himself commands that love.<sup class="ref"><a href="#ref-27">[27]</a></sup></span> <span id="cite-28" class="cite-anchor">The LORD also commands you to <span class="tooltip">rejoice<span class="tooltiptext"><span class="definition-list">To be glad in God by thanking Him as the Giver of every good you have, instead of trusting in the good as your own.</span></span></span>, as David does in <span class="tooltip">Psalm 18<span class="tooltiptext"><span class="definition-list">A song David addressed to the LORD on the day the LORD rescued him from his enemies.</span></span></span> when David praises the LORD alone as his strength and his deliverer.<sup class="ref"><a href="#ref-28">[28]</a></sup></span> <span id="cite-29" class="cite-anchor">Therefore, when your paycheck comes in or someone praises your work, rejoice by thanking God in a short prayer for the pay or the praise as His gift.<sup class="ref"><a href="#ref-29">[29]</a></sup></span>
</p>

<p>
The LORD joins <span class="tooltip">trembling<span class="tooltiptext"><span class="definition-list">Deep awe before the holy God.</span></span></span> to the rejoicing He commands. <span id="cite-30" class="cite-anchor">For when God's people have plenty, they can forget the LORD their God by not keeping His commandments.<sup class="ref"><a href="#ref-30">[30]</a></sup></span> <span id="cite-31" class="cite-anchor">On a day of rejoicing, trembling before God therefore keeps you checking what you do that day against His commandments.<sup class="ref"><a href="#ref-31">[31]</a></sup></span> <span id="cite-32" class="cite-anchor">At the end of a holiday, a family celebration or another day of rejoicing, consider your <span class="tooltip">station<span class="tooltiptext"><span class="definition-list">Your place in life, such as worker, spouse, parent or child, as the Small Catechism uses the word.</span></span></span> according to the <span class="tooltip">Ten Commandments<span class="tooltiptext"><span class="definition-list">The commands God gave Israel at Mount Sinai, which Luther explains in the Small Catechism.</span></span></span> and confess to God the sins you find.<sup class="ref"><a href="#ref-32">[32]</a></sup></span>
</p>

<p>
<span id="cite-33" class="cite-anchor">In everything that is not <span class="tooltip">sin<span class="tooltiptext"><span class="definition-list">Here, anything God's commandments forbid.</span></span></span>,<sup class="ref"><a href="#ref-33">[33]</a></sup></span> <span id="cite-34" class="cite-anchor">a Christian worker who obeys his <span class="tooltip">employer<span class="tooltiptext"><span class="definition-list">The person or company you are hired to work for, including the supervisor who assigns your tasks.</span></span></span> with fear and trembling serves the LORD with fear.<sup class="ref"><a href="#ref-34">[34]</a></sup></span> <span id="cite-35" class="cite-anchor">Through the apostle <span class="tooltip">Paul<span class="tooltiptext"><span class="definition-list">An apostle of Jesus who wrote many of the New Testament letters, including Ephesians.</span></span></span>, the Lord Jesus commands servants to obey their earthly <span class="tooltip">masters<span class="tooltiptext"><span class="definition-list">Here, the people a servant works under; Paul's word includes a slave's owner.</span></span></span> with fear and trembling,<sup class="ref"><a href="#ref-35">[35]</a></sup></span> <span id="cite-36" class="cite-anchor">and that command of the Lord reaches anyone hired to work for an employer.<sup class="ref"><a href="#ref-36">[36]</a></sup></span> When your supervisor gives you a task, do the task as your supervisor asks, with <span class="tooltip">good will<span class="tooltiptext"><span class="definition-list">A willing heart that wants the work done well.</span></span></span> and in fear and trembling before the LORD.
</p>

<p>
<span id="cite-37" class="cite-anchor">Nobody except Jesus has ever served the LORD with perfect fear or rejoiced with perfect trembling.<sup class="ref"><a href="#ref-37">[37]</a></sup></span> <span id="cite-38" class="cite-anchor">Yet <span class="tooltip">for Christ's sake<span class="tooltiptext"><span class="definition-list">Because of what Christ has done for you.</span></span></span> God forgives your failures to serve the LORD, and through <span class="tooltip">faith<span class="tooltiptext"><span class="definition-list">Trust in Christ and His promise of forgiveness.</span></span></span> God receives you into His <span class="tooltip">favor<span class="tooltiptext"><span class="definition-list">God's grace and good will toward you.</span></span></span>.<sup class="ref"><a href="#ref-38">[38]</a></sup></span> <span id="cite-39" class="cite-anchor">Jesus, the King the LORD set on <span class="tooltip">Zion<span class="tooltiptext"><span class="definition-list">The holy hill in Jerusalem where the LORD set His King.</span></span></span>, gave His life as a <span class="tooltip">ransom<span class="tooltiptext"><span class="definition-list">A price paid to set captives free.</span></span></span> for you; He came to serve you.<sup class="ref"><a href="#ref-39">[39]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>Prayer</summary>

<p>
<span id="cite-40" class="cite-anchor">Father, You command the kings and rulers of the earth, and me with them, to serve You with <span class="tooltip">fear<span class="tooltiptext"><span class="definition-list">To honor You with awe and to trust You.</span></span></span> and to <span class="tooltip">rejoice with trembling<span class="tooltiptext"><span class="definition-list">To rejoice in You while living in deep awe before You, the holy God.</span></span></span>.<sup class="ref"><a href="#ref-40">[40]</a></sup></span> <span id="cite-41" class="cite-anchor">Yet on hard days I have not served You with fear, because I feared what a person could do to me more than I feared You.<sup class="ref"><a href="#ref-41">[41]</a></sup></span> <span id="cite-42" class="cite-anchor">Out of fear of people I have done what You forbid and failed to do what You command.<sup class="ref"><a href="#ref-42">[42]</a></sup></span> <span id="cite-43" class="cite-anchor">And on good days I have rejoiced without trembling, because I trusted what I have instead of trusting You.<sup class="ref"><a href="#ref-43">[43]</a></sup></span> <span id="cite-44" class="cite-anchor">But Jesus, Your Son, <span class="tooltip">delighted in the fear of You<span class="tooltiptext"><span class="definition-list">Found His joy in honoring You with awe and trusting You.</span></span></span>, the fear I so often lack.<sup class="ref"><a href="#ref-44">[44]</a></sup></span> <span id="cite-45" class="cite-anchor">Jesus died for my sins, and by His death He <span class="tooltip">delivered<span class="tooltiptext"><span class="definition-list">Set free.</span></span></span> me from slavery to the fear of death.<sup class="ref"><a href="#ref-45">[45]</a></sup></span> <span id="cite-46" class="cite-anchor">Forgive me <span class="tooltip">for Jesus' sake<span class="tooltiptext"><span class="definition-list">Because of what Jesus has done for me.</span></span></span>.<sup class="ref"><a href="#ref-46">[46]</a></sup></span> <span id="cite-47" class="cite-anchor">Jesus tells me not to fear people, who can kill my body but cannot kill my soul, but to fear You.<sup class="ref"><a href="#ref-47">[47]</a></sup></span> <span id="cite-48" class="cite-anchor">Therefore, by Your Holy Spirit, keep me from sin, and keep me fearing, loving and trusting You above all else.<sup class="ref"><a href="#ref-48">[48]</a></sup></span> <span id="cite-49" class="cite-anchor">I <span class="tooltip">commend<span class="tooltiptext"><span class="definition-list">Hand over to You, trusting You to keep me.</span></span></span> myself, body and soul, into Your hands.<sup class="ref"><a href="#ref-49">[49]</a></sup></span> <span id="cite-50" class="cite-anchor">Because Jesus has delivered me from slavery to the fear of death, I <span class="tooltip">serve<span class="tooltiptext"><span class="definition-list">Obey and honor You in my daily life.</span></span></span> You and rejoice in You.<sup class="ref"><a href="#ref-50">[50]</a></sup></span>
</p>

<p>
  <span class="selah-marker">
    <em>AMEN</em>
  </span>
</p>
</details>
<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">&#8617;</a> Psalm 2:10-11 (ESV): "Now therefore, O kings, be wise; be warned, O rulers of the earth. Serve the LORD with fear, and rejoice with trembling." For the LORD speaking these commands through the psalmist, see the Psalm 2:10 Insight.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">&#8617;</a> Psalm 2:2 (ESV): "The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his Anointed, saying,"</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">&#8617;</a> Psalm 2:4-5 (ESV): "He who sits in the heavens laughs; the Lord holds them in derision. Then he will speak to them in his wrath, and terrify them in his fury ..."</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">&#8617;</a> "Rejoice" in Psalm 2:11 translates the Hebrew gil (Strong's H1523; Brown-Driver-Briggs Hebrew lexicon, gil, sense 1, "rejoice"), which occurs only here in Psalm 2. "Laughs" in Psalm 2:4 translates a different Hebrew word, sachaq (Strong's H7832), and "Blessed" in Psalm 2:12 translates another, 'ashre (Strong's H835).</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">&#8617;</a> The Lutheran Study Bible, word note on "fear" at Psalm 2:11: "Hbr yare', as in "fear the Lord" and "fear God"--common expressions in the Psalms. They mean to "trust in the Lord."" The Small Catechism names fear beside trust (First Commandment, quoted at note 16). Apology of the Augsburg Confession XII 38 (Triglot): "And thus filial fear can be clearly defined as such anxiety as has been connected with faith, i.e., where faith consoles and sustains the anxious heart. It is servile fear when faith does not sustain the anxious heart."</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">&#8617;</a> Augsburg Confession II 1 (Triglot): "Also they teach that since the fall of Adam all men begotten in the natural way are born with sin, that is, without the fear of God, without trust in God, and with concupiscence; and that this disease, or vice of origin, is truly sin, even now condemning and bringing eternal death upon those not born again through Baptism and the Holy Ghost." See also Psalm 36:1 (ESV): "Transgression speaks to the wicked deep in his heart; there is no fear of God before his eyes." Luther, Operationes in Psalmos, on Psalm 2:11 (trans. Cole, vol. 1, p. 98): "First, a serving in security and a rejoicing in the Lord without fear: these are peculiar to hypocrites, who are secure, who please themselves, and who appear to themselves to be not unuseful servants and to have great merit on their side."</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">&#8617;</a> The Lutheran Study Bible, note on Psalm 2:11: "fear . . . rejoice with trembling. God's mercy and protection cause His subjects to rejoice. At the same time, His righteousness shakes the disobedient." That the LORD in His righteousness makes the disobedient tremble is the study's plain wording of the note's "His righteousness shakes the disobedient."</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">&#8617;</a> Deuteronomy 17:19-20 (ESV), of Israel's king and his copy of the law: "And it shall be with him, and he shall read in it all the days of his life, that he may learn to fear the LORD his God by keeping all the words of this law and these statutes, and doing them, that his heart may not be lifted up above his brothers, and that he may not turn aside from the commandment, either to the right hand or to the left, so that he may continue long in his kingdom, he and his children, in Israel."</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">&#8617;</a> 2 Chronicles 26:5 (ESV): "He set himself to seek God in the days of Zechariah, who instructed him in the fear of God, and as long as he sought the LORD, God made him prosper."</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#8617;</a> 2 Chronicles 26:16 (ESV): "But when he was strong, he grew proud, to his destruction. For he was unfaithful to the LORD his God and entered the temple of the LORD to burn incense on the altar of incense." The Hebrew says literally that Uzziah's heart was lifted up (gavah libbo); Deuteronomy 17:20 uses a different verb (rum levavo); the two passages describe the same pride in meaning, not in the same words. For the LORD's judgment on Uzziah (leprosy to the day of his death), see 2 Chronicles 26:17-21.</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#8617;</a> The study's conclusion from Psalm 2:11, Deuteronomy 17:19-20 and 2 Chronicles 26:5, 16.</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#8617;</a> Isaiah 11:1-3 (ESV): "There shall come forth a shoot from the stump of Jesse, and a branch from his roots shall bear fruit. And the Spirit of the LORD shall rest upon him, the Spirit of wisdom and understanding, the Spirit of counsel and might, the Spirit of knowledge and the fear of the LORD. And his delight shall be in the fear of the LORD." (Isaiah 11:3 is the source of "this King would delight in the fear of the LORD.") In Isaiah 11:2-3, "fear" translates the same Hebrew noun (yir'ah) as "fear" in Psalm 2:11.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#8617;</a> See [12] above.</li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#8617;</a> Romans 15:12 (ESV): "And again Isaiah says, "The root of Jesse will come, even he who arises to rule the Gentiles; in him will the Gentiles hope."" Paul quotes Isaiah 11:10; the one he speaks of is Christ (Romans 15:8: "For I tell you that Christ became a servant to the circumcised to show God's truthfulness, in order to confirm the promises given to the patriarchs,"). That Christ is the King who keeps the fear of the LORD commanded in Psalm 2:11 is the study's conclusion from Isaiah 11:1-3 and Romans 15:12. Paul's "root of Jesse" is Isaiah's name for the same descendant (Isaiah 11:1, 10).</li>
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#8617;</a> See [14] above.</li>
    <li id="ref-16"><a href="#cite-16" class="ref-back">&#8617;</a> Formula of Concord, Solid Declaration III 15: Christ "in our stead was voluntarily made under the Law, and fulfilled it by this obedience." Small Catechism, First Commandment: "We should fear, love, and trust in God above all things." That Christ's keeping of the Law includes the fear of the LORD commanded in Psalm 2:11 is the study's conclusion from the sources above. God counts Christ's obedience to you through faith (Formula of Concord, Solid Declaration III 15, above). Romans 5:19 (ESV): "For as by the one man's disobedience the many were made sinners, so by the one man's obedience the many will be made righteous."</li>
    <li id="ref-17"><a href="#cite-17" class="ref-back">&#8617;</a> Romans 5:10 (ESV): "For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life."</li>
    <li id="ref-18"><a href="#cite-18" class="ref-back">&#8617;</a> The Lutheran Study Bible, note on Psalm 2:11: "God's mercy and protection cause His subjects to rejoice." See also Philippians 4:4 (ESV): "Rejoice in the Lord always; again I will say, rejoice."</li>
    <li id="ref-19"><a href="#cite-19" class="ref-back">&#8617;</a> The study's conclusion from The Lutheran Study Bible's note on Psalm 2:11 (note 18) and Romans 5:10 (note 17). On the kings and rulers setting themselves against the LORD and His Anointed, see Psalm 2:2. John 8:56 (ESV): "Your father Abraham rejoiced that he would see my day. He saw it and was glad." Hebrews 11:13 (ESV): "These all died in faith, not having received the things promised, but having seen them and greeted them from afar, and having acknowledged that they were strangers and exiles on the earth."</li>
    <li id="ref-20"><a href="#cite-20" class="ref-back">&#8617;</a> See [19] above.</li>
    <li id="ref-21"><a href="#cite-21" class="ref-back">&#8617;</a> See [19] above.</li>
    <li id="ref-22"><a href="#cite-22" class="ref-back">&#8617;</a> The Lutheran Study Bible, note on Philippians 2:12: "with fear and trembling. The congregation cannot boast about its accomplishments, least of all their salvation. Paul commanded that fear and trembling accompany the lives of believers to keep our rebellious, sinful human nature (Rm 5:6-10) subdued in the service of God and neighbor." Luther (Cole, vol. 1, p. 98) describes the righteous as brought "to despair of themselves and of all their own works," yet resting in the righteousness "in which they rejoice in the mercy of God." See also Hebrews 12:28 (ESV): "Therefore let us be grateful for receiving a kingdom that cannot be shaken, and thus let us offer to God acceptable worship, with reverence and awe," and The Lutheran Study Bible's note there: "God's presence calls for serious hearing, genuine repentance, and extraordinary joy. Cf Ps 2:12." Formula of Concord, Epitome VI 4: believers are "in a constant struggle against the flesh, that is, against the corrupt nature and disposition which cleaves to us unto death," and the old Adam is "subdued against his will, not only by the admonition and threatening of the Law, but also by punishments and blows."</li>
    <li id="ref-23"><a href="#cite-23" class="ref-back">&#8617;</a> See [22] above.</li>
    <li id="ref-24"><a href="#cite-24" class="ref-back">&#8617;</a> Philippians 2:13 (ESV): "for it is God who works in you, both to will and to work for his good pleasure." Formula of Concord, Solid Declaration II 39: "the Holy Ghost, as Paul himself speaks concerning this, works such willing and doing, Phil. 2:13." That this includes serving the LORD with fear and rejoicing with trembling is the study's application to Psalm 2:11.</li>
    <li id="ref-25"><a href="#cite-25" class="ref-back">&#8617;</a> Psalm 2:10-11 (ESV): "Now therefore, O kings, be wise; be warned, O rulers of the earth. Serve the LORD with fear, and rejoice with trembling." That the command reaches every reader is the study's application.</li>
    <li id="ref-26"><a href="#cite-26" class="ref-back">&#8617;</a> Matthew 6:24 (ESV): "No one can serve two masters, for either he will hate the one and love the other, or he will be devoted to the one and despise the other. You cannot serve God and money." 2 Timothy 3:2, 4 (ESV): "For people will be lovers of self, lovers of money ... lovers of pleasure rather than lovers of God." Naming self and pleasure as masters is the study's own application. Luther agrees, on Psalm 2:11 (Operationes in Psalmos, 1519-21, trans. Henry Cole, Luther's Commentary on the First Twenty-Two Psalms, vol. 1, p. 99): "he does not say serve yourself, nor your own belly, nor your gold ... for all these things are a kind of idolatry."</li>
    <li id="ref-27"><a href="#cite-27" class="ref-back">&#8617;</a> Leviticus 19:18 (ESV): "you shall love your neighbor as yourself: I am the LORD." Galatians 5:13 (ESV): "through love serve one another." That serving your neighbor in love is part of serving the LORD is the study's own conclusion from these verses.</li>
    <li id="ref-28"><a href="#cite-28" class="ref-back">&#8617;</a> Psalm 18:1-3 (ESV): "I love you, O LORD, my strength. The LORD is my rock and my fortress and my deliverer, my God, my rock, in whom I take refuge, my shield, and the horn of my salvation, my stronghold. I call upon the LORD, who is worthy to be praised, and I am saved from my enemies." Psalm 18:31 (ESV): "For who is God, but the LORD? And who is a rock, except our God?" Psalm 18:46 (ESV): "The LORD lives, and blessed be my rock, and exalted be the God of my salvation". The superscription says David addressed the song to the LORD "on the day when the LORD delivered him from the hand of all his enemies, and from the hand of Saul." Psalm 18 does not use the word "rejoice"; reading David's praise of the LORD as the rejoicing this psalm commands is the study's own.</li>
    <li id="ref-29"><a href="#cite-29" class="ref-back">&#8617;</a> James 1:17 (ESV): "Every good gift and every perfect gift is from above, coming down from the Father of lights". 1 Corinthians 4:7 (ESV): "What do you have that you did not receive? If then you received it, why do you boast as if you did not receive it?" That rejoicing as the LORD commands means thanking God as the Giver is the study's own conclusion from these verses. Luther agrees, following his Latin Bible's "rejoice in him" (Cole, vol. 1, p. 99): "Therefore rejoice 'in him,' not in yourselves ... but ascribest every thing unto God, and praisest, blessest, and lovest him in all things." A paycheck and praise for your work are examples of gifts received; the practice is the study's own.</li>
    <li id="ref-30"><a href="#cite-30" class="ref-back">&#8617;</a> Deuteronomy 8:11-13 (ESV): "Take care lest you forget the LORD your God by not keeping his commandments and his rules and his statutes, which I command you today, lest, when you have eaten and are full and have built good houses and live in them, and when your herds and flocks multiply and your silver and gold is multiplied and all that you have is multiplied," and 8:14: "you forget the LORD your God". Moses spoke these words to Israel before they entered the land.</li>
    <li id="ref-31"><a href="#cite-31" class="ref-back">&#8617;</a> That trembling before God on a day of rejoicing keeps you checking what you do that day against His commandments is the study's own conclusion from Deuteronomy 8:11-14 and this psalm. Luther agrees, on Psalm 2:11 (Cole, vol. 1, p. 99): "Though, indeed, the trembling before God is more in peril in prosperity than the fear of God is in adversity. Because, in prosperity we rejoice in security, for it is difficult to fear, much more to tremble, when everything goes as we wish."</li>
    <li id="ref-32"><a href="#cite-32" class="ref-back">&#8617;</a> Small Catechism, Confession: "Here consider your station according to the Ten Commandments, whether you are a father, mother, son, daughter, master, mistress, a man-servant or maid-servant; whether you have been disobedient, unfaithful, slothful; whether you have grieved any one by words or deeds; whether you have stolen, neglected, or wasted aught, or done other injury." Luther places this self-examination before private confession to the pastor (the confessor), whose absolution the penitent receives "as from God Himself"; using the same examination to confess to God in prayer at the end of a day of rejoicing is the study's own application. A holiday and a family celebration are examples, as are the worker, spouse, parent and child in the tooltip on "station".</li>
    <li id="ref-33"><a href="#cite-33" class="ref-back">&#8617;</a> Acts 5:29 (ESV): "But Peter and the apostles answered, 'We must obey God rather than men.'" Augsburg Confession XVI 6-7: "Therefore, Christians are necessarily bound to obey their own magistrates and laws save only when commanded to sin; for then they ought to obey God rather than men. Acts 5:29." Augsburg Confession XVI speaks of civil rulers and laws; applying the same limit to an employer is the study's own application.</li>
    <li id="ref-34"><a href="#cite-34" class="ref-back">&#8617;</a> That a Christian worker who obeys his employer with fear and trembling, in everything that is not sin, serves the LORD with fear is the study's own conclusion from Ephesians 6:5-7 ("as to the Lord") and the note in [35], and the Table of Duties in [36]. Paul does not cite this psalm; setting Paul's "fear and trembling" beside this psalm is the study's own. The supervisor's task in the practice is an example; the practice is the study's own.</li>
    <li id="ref-35"><a href="#cite-35" class="ref-back">&#8617;</a> Ephesians 6:5-7 (ESV): "Bondservants, obey your earthly masters with fear and trembling, with a sincere heart, as you would Christ, not by the way of eye-service, as people-pleasers, but as bondservants of Christ, doing the will of God from the heart, rendering service with a good will as to the Lord and not to man," Paul writes to the bondservants (people bound to serve a master; the word includes slaves) of his day. The Lutheran Study Bible, note on Ephesians 6:5: "Slaves. The same word is translated servants in v 6. masters. Gk kyrios, lord. Paul uses this wordplay to teach them to honor the Lord through their master." Paul calls the earthly masters "lord" (kyrios), the same word he uses for Jesus; in Ephesians 6:7, "as to the Lord" translates the same Greek word.</li>
    <li id="ref-36"><a href="#cite-36" class="ref-back">&#8617;</a> Small Catechism, Table of Duties, "For Male and Female Servants, Hired Men, and Laborers": "Servants, be obedient to them that are your masters according to the flesh, with fear and trembling, in singleness of your heart, as unto Christ; not with eye-service, as men-pleasers, but as the servants of Christ, doing the will of God from the heart; with good will doing service as to the Lord, and not to men ... Eph. 6:5ff; Col. 3:22." That the command reaches anyone hired to work for an employer is the study's application of the Table of Duties' "Hired Men, and Laborers"; the study does not make an employee a slave.</li>
    <li id="ref-37"><a href="#cite-37" class="ref-back">&#8617;</a> Ecclesiastes 7:20 (ESV): "Surely there is not a righteous man on earth who does good and never sins." 1 John 1:8 (ESV): "If we say we have no sin, we deceive ourselves, and the truth is not in us." Hebrews 4:15 (ESV): "For we do not have a high priest who is unable to sympathize with our weaknesses, but one who in every respect has been tempted as we are, yet without sin."</li>
    <li id="ref-38"><a href="#cite-38" class="ref-back">&#8617;</a> Augsburg Confession IV 1-2: "Also they teach that men cannot be justified before God by their own strength, merits, or works, but are freely justified for Christ's sake, through faith, when they believe that they are received into favor, and that their sins are forgiven for Christ's sake, who, by His death, has made satisfaction for our sins."</li>
    <li id="ref-39"><a href="#cite-39" class="ref-back">&#8617;</a> Mark 10:45 (ESV): "For even the Son of Man came not to be served but to serve, and to give his life as a ransom for many." Psalm 2:6 (ESV): "As for me, I have set my King on Zion, my holy hill." For Jesus as the King the LORD set on Zion, see this card's Fulfillment. "A ransom for you" and "to serve you" apply Jesus' "for many" to the reader.</li>
    <li id="ref-40"><a href="#cite-40" class="ref-back">&#8617;</a> Psalm 2:10-11 (ESV): "Now therefore, O kings, be wise; be warned, O rulers of the earth. Serve the LORD with fear, and rejoice with trembling." On "fear": The Lutheran Study Bible, word note on "fear" at Psalm 2:11: "... They mean to "trust in the Lord."" Small Catechism, First Commandment: "We should fear, love, and trust in God above all things." Apology of the Augsburg Confession XII 38: "And thus filial fear can be clearly defined as such anxiety as has been connected with faith, i.e., where faith consoles and sustains the anxious heart." That the command to the kings reaches the person praying is the study's own application (see the Lessons above).</li>
    <li id="ref-41"><a href="#cite-41" class="ref-back">&#8617;</a> Matthew 10:28 (ESV; see [47]) teaches the fear of God over the fear of people. Reading the command to serve with fear as tested on hard days follows Luther on Psalm 2:11 (see [42]); the prayer confesses the acts and the misplaced fear, not the feeling of being afraid.</li>
    <li id="ref-42"><a href="#cite-42" class="ref-back">&#8617;</a> Luther, Operationes in Psalmos on Psalm 2:11, trans. Henry Cole, Luther's Commentary on the First Twenty-Two Psalms, vol. 1, p. 99, agreeing: "in adversity it is a hard matter not to faint, not to complain, not to become impatient, and, from the fear of evil, not to do things, and to leave them undone, contrary to the commands of God; and thus by the fear of God, to overcome the fear of the creature".</li>
    <li id="ref-43"><a href="#cite-43" class="ref-back">&#8617;</a> Large Catechism, First Commandment 6: "Lo, such a man also has a god, Mammon by name, i.e., money and possessions, on which he sets all his heart, and which is also the most common idol on earth." 7: "He who has money and possessions feels secure, and is joyful and undismayed as though he were sitting in the midst of Paradise." Reading the command to rejoice with trembling as tested on good days follows Luther on Psalm 2:11 (trans. Cole, vol. 1, p. 99; quoted in the Lessons above, [31]); that the failure on such days is trusting what one has instead of God is drawn from these words of the Large Catechism.</li>
    <li id="ref-44"><a href="#cite-44" class="ref-back">&#8617;</a> Isaiah 11:3 (ESV): "And his delight shall be in the fear of the LORD." Isaiah foretold this of the King from David's family, and Romans 15:12 identifies the root of Jesse, of whom Isaiah 11 speaks, as Christ (see the Fulfillment above). Jesus' delight in the fear of the LORD is named here as the fear the person praying so often lacks; the ground of forgiveness is His death ([45], [46]).</li>
    <li id="ref-45"><a href="#cite-45" class="ref-back">&#8617;</a> Augsburg Confession IV 2: Christ, "who, by His death, has made satisfaction for our sins." Hebrews 2:14-15 (ESV): "Since therefore the children share in flesh and blood, he himself likewise partook of the same things, that through death he might destroy the one who has the power of death, that is, the devil, and deliver all those who through fear of death were subject to lifelong slavery." That the fear of what a person can do (Matthew 10:28: "those who kill the body") is answered by this deliverance from the fear of death is the study's own application; it concerns the fear of people only.</li>
    <li id="ref-46"><a href="#cite-46" class="ref-back">&#8617;</a> Augsburg Confession IV 1-2: "... freely justified for Christ's sake, through faith, when they believe that they are received into favor, and that their sins are forgiven for Christ's sake, who, by His death, has made satisfaction for our sins."</li>
    <li id="ref-47"><a href="#cite-47" class="ref-back">&#8617;</a> Matthew 10:28 (ESV): "And do not fear those who kill the body but cannot kill the soul. Rather fear him who can destroy both soul and body in hell."</li>
    <li id="ref-48"><a href="#cite-48" class="ref-back">&#8617;</a> Small Catechism, Daily Prayers, Morning Prayer: "keep me this day also from sin and all evil, that all my doings and life may please Thee." Small Catechism, First Commandment: "We should fear, love, and trust in God above all things."</li>
    <li id="ref-49"><a href="#cite-49" class="ref-back">&#8617;</a> Small Catechism, Daily Prayers, Morning Prayer: "For into Thy hands I commend myself, my body and soul, and all things." That commending oneself into God's hands is the trust that answers the fear of what a person can do is the study's own application.</li>
    <li id="ref-50"><a href="#cite-50" class="ref-back">&#8617;</a> Hebrews 2:15 (ESV; see [45]): "and deliver all those who through fear of death were subject to lifelong slavery." The Lutheran Study Bible, note on Psalm 2:11: "God's mercy and protection cause His subjects to rejoice." Philippians 4:4 (ESV): "Rejoice in the Lord always; again I will say, rejoice." That this deliverance frees the person praying to serve and rejoice in God is the study's own application.</li>
  </ol>
</div>
</details>
`
    },
{   label: "Psalm 2:12",
    title: "Kiss the Son",
    image: "lyre.png",
    genre: "Royal",
    parallelism: "Antithetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">2:12</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Kiss the Son,<br>lest he be angry, and you perish in the way,<br>for his wrath is quickly kindled.<br>Blessed are all who take refuge in him.<br><small>(ESV)</small>`],
      KJV: [`Kiss the Son, lest he be angry, and ye perish from the way, when his wrath is kindled but a little. Blessed are all they that put their trust in him.<br><small>(KJV)</small>`],
      NASB: [`Kiss the Son, that He not be angry and you perish on the way,<br>For His wrath may be kindled quickly.<br>How blessed are all who take refuge in Him!<br><small>(NASB)</small>`],
      NIV: [`Kiss his son, or he will be angry<br>and your way will lead to your destruction,<br>for his wrath can flare up in a moment.<br>Blessed are all who take refuge in him.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">נַשְּׁקוּ־בַר פֶּן־יֶאֱנַף וְתֹאבְדוּ דֶרֶךְ כִּי־יִבְעַר כִּמְעַט אַפּוֹ אַשְׁרֵי כָּל־חוֹסֵי בוֹ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },
    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
<span class="tooltip">
    <strong>Kiss</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">נַשְּׁקוּ</span>
            <span class="transliteration">(nashshequ)</span>
        </span>
        <span class="definition-list">
            Piel imperative, masculine plural, of <span dir="rtl">נָשַׁק</span> (nashaq), "kiss." The Lutheran Study Bible's note on this word: "A subject acknowledged the dominance of a king by kissing the hem of his garment or his hand."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 1 Samuel 10:1, "and kissed him" (Samuel kissing Saul) &#8212; the same word, there in the Qal stem instead of the Piel used here
        </small>
    </span>
</span>
the
<span class="tooltip">
    <strong>Son</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בַר</span>
            <span class="transliteration">(bar)</span>
        </span>
        <span class="definition-list">
            Noun, masculine singular, of <span dir="rtl">בַּר</span> (bar), "son," with no word for "the" in the Hebrew. In the Brown-Driver-Briggs Hebrew lexicon, bar is an "Aramaism for <span dir="rtl">בֵּן</span>" (ben), the usual Hebrew word for "son": bar is the word for "son" in Aramaic. A separate word spelled the same, bar, means "pure, clean." Aquila and Symmachus, early translators of the Old Testament into Greek, and Jerome, in his Latin translation of the Psalms from the Hebrew, read that word here, in the sense "kiss purely, do sincere homage." Young's Literal Translation also departs from "son," with "the Chosen One." Brown-Driver-Briggs lists "kiss the son" first and marks the "kiss purely" reading "perhaps."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 31:2, "What are you doing, son of my womb?" &#8212; the same noun, bar
        </small>
    </span>
</span>,
lest he
<span class="tooltip">
    <strong>be angry</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יֶאֱנַף</span>
            <span class="transliteration">(ye'enaf)</span>
        </span>
        <span class="definition-list">
            Qal imperfect, third person masculine singular, of <span dir="rtl">אָנַף</span> ('anaf), "be angry."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 79:5, "Will you be angry forever?" &#8212; the same word in the same stem (Qal imperfect), there in the second person, "you"
        </small>
    </span>
</span>,
and you
<span class="tooltip">
    <strong>perish in the way</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">וְתֹאבְדוּ דֶרֶךְ</span>
            <span class="transliteration">(wetovedu derekh)</span>
        </span>
        <span class="definition-list">
            The prefix <span dir="rtl">וְ</span>, "and," plus a Qal form, second person masculine plural, of <span dir="rtl">אָבַד</span> (avad). The Brown-Driver-Briggs Hebrew lexicon lists this verse under "perish, be exterminated (judgment for sin)," among verses about nations other than Israel. Then <span dir="rtl">דֶּרֶךְ</span> (derekh), "way," with no word for "in" before derekh in the Hebrew. The ESV reads "perish in the way," the King James Version reads "perish from the way," and Young's Literal Translation reads "lose the way."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 4:26, "you will soon utterly perish from the land" &#8212; the same word and stem, also addressed to "you" plural, there with "from" written in the Hebrew
        </small>
    </span>
</span>,
for
<span class="tooltip">
    <strong>his wrath</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַפּוֹ</span>
            <span class="transliteration">(appo)</span>
        </span>
        <span class="definition-list">
            Noun, masculine singular, of <span dir="rtl">אַף</span> (aph), "anger," plus the ending "his." The noun aph comes from the same root as <span dir="rtl">אָנַף</span> ('anaf), "be angry," earlier in this verse.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 30:27, "burning with his anger" &#8212; "his anger" is the same form, appo
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>is quickly kindled</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִבְעַר כִּמְעַט</span>
            <span class="transliteration">(yiv'ar kim'at)</span>
        </span>
        <span class="definition-list">
            Qal imperfect, third person masculine singular, of <span dir="rtl">בָּעַר</span> (ba'ar), "begin to burn, be kindled," used here in a figurative sense. Then <span dir="rtl">כִּמְעַט</span> (kim'at), literally "like a little," which with an imperfect verb means "quickly." The King James Version's "kindled but a little" follows the literal wording.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 81:14 (81:15 in the Hebrew), "I would soon subdue their enemies" &#8212; "soon" is the same kim'at, also with an imperfect verb
        </small>
    </span>
</span>.
<span class="tooltip">
    <strong>Blessed</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַשְׁרֵי</span>
            <span class="transliteration">(ashrei)</span>
        </span>
        <span class="definition-list">
            An exclamation, "O happiness, blessedness of," here placed before "all" and a participle ("all who take refuge").
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 30:18, "blessed are all those who wait for him" &#8212; the same word, also before "all" and a participle
        </small>
    </span>
</span>
are
<span class="tooltip">
    <strong>all who take refuge in him</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כָּל־חוֹסֵי בוֹ</span>
            <span class="transliteration">(kol-chosei vo)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">כָּל</span> (kol), "all," plus the Qal participle, masculine plural, of <span dir="rtl">חָסָה</span> (chasah), "seek refuge," then <span dir="rtl">בוֹ</span> (vo), "in him": literally "all those seeking refuge in him."
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Nahum 1:7, "he knows those who take refuge in him" &#8212; the same participle, followed by the same "in him"
        </small>
    </span>
</span>.
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>
`
    },

	/* --- PSALM 3 --- */
{ label: "Psalm 3:1",
      title: "David fled from Absalom his son",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    conditions: ["fear", "betrayal"],
    conditionAngle: "surrounded by enemies and betrayed by his own son, yet sleeps in peace trusting God's protection",
	  image: "lyre.png",
	  text:`
    <div class="verse-row">
      <div class="verse-num">3:1</div>
      <div class="verse-content">
        <span class="verse-indent">Save Me, O My God</span><br>
        <span class="verse-indent">O LORD, how many are my foes!</span><br>
		<span class="verse-indent">Many are rising against me;</span><br>
      </div>
    </div>
  `,

      insight: `<p> Absolam who is David's son who is now king of Isreal is building his army and names his father David an enemy.
Absolam and his people say the David will not be protected by God or saved by Him. (Most likely because of what David did to Uriah).
David says: But You oh Lord, are protecting me and keeping my status of king as vindicated.
I (David) called to the Lord, and He answered me from Mount Zion. </p> 

<p><em>The City of David and Zion</p></em>

<img src="TMAPMZ.png" alt="Mount Zion" height="300" width="auto"/>

<p> The Lord supports me (David) when I am asleep.
I will not be afraid of the thousands who have set their vengeance towards me everywhere.
Rise up, O Lord! And give me freedom. Striking down the wicked is what You do!
Saving and possessing is what you do! You bless your people! </p>
<hr>
<details class="study-section">
<summary>Prayer</summary>
<p><em>This restates the same cry above in plain, contemporary words &#8212; not a replacement for it.</em></p>
<p>
Lord, my enemies are many, and the one rising against me is my own son. I am surrounded, and by every human measure I should be afraid. But You are protecting me and keeping me secure, even now. Because You sustain me while I sleep, I am not afraid of the thousands set against me on every side. Rise up, O Lord &#8212; strike down what is wicked, save what is Yours, and bless Your people.
</p>
<span class="selah-marker"><em>AMEN</em></span>
</details>
`

	},

	/* --- PSALM 4 --- */
   { label: "Psalm 4:1",
    title: "Answer Me When I Call",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    conditions: ["distress", "false accusation", "anger", "sleeplessness"],
    conditionAngle: "answers slander and provocation, then lies down in peace despite trouble",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:1</div>
        <div class="verse-content">
          Answer me when I call to You, God of my righteousness. In the past when I have been in distress, You have given me relief. Have mercy on me and hear my prayer.
        </div>
      </div>
    `,
insight: `
      <p>David is under attack (slander, opposition). His enemies are spreading lies about him, trusting in their own plans rather than recognizing David as God's chosen.
	  David contrasts their pursuit of "worthless lies" with his own trust in God's righteousness. 
	  He's confident God will vindicate him because of past faithfulness.</p>
	  
	  <p><em> David addresses his enemies</em></p>
	  
<p> Be shaken [by what I've said], but don't let it drive you to sin. Instead, reflect deeply in your 	heart when you lie down tonight, and then be still [before God]. </strong></p>

<p><em> David is essentially saying</em></p>

<p> "My rebuke should shake you up - good! Let it disturb you. But instead of reacting defensively or angrily against me, take that emotional energy and turn it inward. Tonight, when you're alone with your thoughts, honestly examine your heart. Ask yourself: 
'Am I really in the right here? Am I pursuing lies? Am I opposing God's will?' And after you've searched your heart, be quiet before God. Don't rush to defend yourself or plot your next move. Just be still. </p>

<p> Apostle Paul quotes verse 3: "Be angry and do not sin; do not let the sun go down on your anger, and give no opportunity to the devil."</p>

<p><em> Paul's application </em></p> 

<p>Adds urgency, deal with it quickly (don't let sun go down), Makes spiritual warfare explicit (don't give the devil a foothold), Same principle: anger itself isn't sin, but unresolved/misdirected anger leads to sin </p>

<hr>
<details class="study-section">
<summary>Prayer</summary>
<p><em>This restates the same cry above in plain, contemporary words &#8212; not a replacement for it.</em></p>
<p>
Answer me, God of my righteousness, when I call to You &#8212; You have given me relief before, in real distress. People are spreading lies about me, chasing empty plans against what You have established, and it is right to feel shaken by that. But don&#8217;t let that shaking become sin. Let me examine my own heart honestly when I lie down tonight, and then be still before You rather than plotting my own defense. Turn me back to true worship and real trust in You, not empty ritual. Lift the light of Your face on me &#8212; the same light now shining in the face of Jesus Christ &#8212; for Your favor is the only good I actually need. Let that favor be a deeper joy to me than any harvest of grain or wine could give my enemies. And because You alone, LORD, make me dwell in safety, let me lie down and sleep in peace tonight.
</p>
<span class="selah-marker"><em>AMEN</em></span>
</details>
    `
  },
  { label: "Psalm 4:2",
    title: "How Long Will You Slander Me?",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:2</div>
        <div class="verse-content">
          Fellow humans, how long will you slander me and attack my reputation? How long will you love worthless schemes and pursue the lie that you can succeed against God's anointed?
        </div>
      </div>
    `,
    insight: `<p>David addresses the heart of his enemies: they are chasing "worthless lies" and delusions of grandeur that they can somehow thwart God's will for His anointed king.</p>`
  },
 { label: "Psalm 4:4",
    title: "Be Angry and Do Not Sin",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:4</div>
        <div class="verse-content">
          Be shaken [by what I've said], but don't let it drive you to sin. Instead, reflect deeply in your heart when you lie down tonight, and then be still [before God].
        </div>
      </div>
    `,
    insight: `
      <p><strong>Apostle Paul quotes this verse in Ephesians 4:26:</strong> "Be angry and do not sin; do not let the sun go down on your anger, and give no opportunity to the devil."</p>
      <p>David is essentially saying: "Turn that emotional energy inward. Examine your heart. Ask: 'Am I really in the right here?' Then be quiet before God. Don't rush to plot your next move."</p>
    `
  },
{ label: "Psalm 4:5",
    title: "Offer Right Sacrifices",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:5</div>
        <div class="verse-content">
          Offer right sacrifices [worship God sincerely from a repentant heart] and put your trust in the LORD [instead of pursuing your worthless plans].
        </div>
      </div>
    `,
    insight: `<p>David's instruction: STOP attacking based on lies. Come back to God genuinely with repentant hearts and right living, not just empty rituals.</p>
	<p><em> David is essentially saying: </em></p>
You've been attacking me based on lies, trusting in your own schemes. STOP. Instead, come back to God genuinely - not with empty rituals, 
but with repentant hearts and right living. Stop trusting in your ability to succeed against God's plan. Trust in the LORD instead. </p> 

<p><em> Explicit personal paraphrase with subtext: </p></em>

<p> People are asking, 'Who will show us good?' [whether in cynicism or desperation]. LORD, I'm answering that question with a prayer: Lift up the light of Your face upon us - for 
Your favor alone is the source of all true good. LORD! We need YOUR favor, YOUR presence, YOUR blessing. </p>

<p><em> David is essentially saying: </p></em>

<p> "Many people around me are asking in [discouragement or cynicism], 'Who can show us any good? Where will blessing and prosperity come from?' But LORD, I know the answer to their question - 
it's found only in You. Please lift up the light of Your face upon us - let Your favor shine on us, for Your presence and blessing are the only true good we need." </p>

<p><em> Connections: </p></em>

<p> 2 Corinthians 4:6 </p>

<p> "For God, who said, 'Let light shine out of darkness,' has shone in our hearts to give the light of the knowledge of the glory of God in the face of Jesus Christ."
In Christ, we see "the light of God's face", Jesus is the full revelation of God's favor, through Christ, God's face shines on us permanently.</p>

<p> John 1:14 </p>

<p> "And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth."
The glory we "see" in Jesus = the "light of God's face" David prayed for</p>

<p> Matthew 5:16 </p>
<p> "Let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven."Believers now reflect the light of God's face to the world </p>

<p><em> Prayer: <p></em>
<p> Be near to me Lord. Bless us and hold us in your favor. Guide us and show us the path to the light who is Jesus Christ. Bring us joy and gladness. 
Deliver us from this body of sin and shine your face upon us. </p>`
  },
 { label: "Psalm 4:6",
    title: "The Light of Your Face",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:6</div>
        <div class="verse-content">
          Many people around me are asking, 'Who will show us good?' LORD, I'm answering that question with a prayer: Lift up the light of Your face upon us—for Your favor alone is the source of all true good.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Connections:</strong> In 2 Corinthians 4:6, we see "the light of God's face" in Jesus Christ. John 1:14 describes His glory as full of grace and truth. Matthew 5:16 calls us to reflect that light to the world.</p>
      <p><strong>Prayer:</strong> Be near to me Lord. Bless us and hold us in your favor. Guide us and show us the path to the light who is Jesus Christ. Bring us joy and gladness.</p>
    `
  },
  { label: "Psalm 4:7",
    title: "Joy Greater than Harvest",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Antithetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:7</div>
        <div class="verse-content">
          God's favor brings deeper, greater joy than wealth ever could. My enemies' joy depends on external circumstances (grain and wine harvest). My joy is deeper because it comes from Your presence and favor.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Spiritual joy > material joy.</strong> David's joy doesn't depend on harvest festivals or full granaries; it comes from knowing God. Being WITH God is better than having things FROM God.</p>
	  
	  <p><strong> I (David) may not have material abundance, I may be going through hardship, BUT I have something better, God's favor brings deeper, greater joy than wealth ever could. 
My enemies (persecutors and anyone whose joy depends on circumstances rather than God) joy depends on external circumstances which are temporary (grain, wine – harvest, festivals). 
My joy is deeper and greater than my enemies joy. My deep joy comes from Your presence and knowing Your favor is in me as king of Israel. </strong></p> 

<p> Even when they're at their happiest moment - celebrating an abundant harvest with plenty of food and wine - my joy in You surpasses theirs. Because my joy doesn't depend on circumstances. 
My joy comes from You and surpasses anything material prosperity could bring. </p>
 
<p> Spiritual joy > material joy
<br> God's presence > God's presents
<br> Being WITH God > having things FROM God
<br> Knowing Him > knowing abundance </p>

<p><em> Although David is being sought out to be killed David is at ease. </p></em>
    `
  },
   { label: "Psalm 4:8",
    title: "In Peace I Lie Down",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">4:8</div>
        <div class="verse-content">
          In peace I will both lie down and sleep, for you alone, O LORD, make me dwell in safety.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Radical Trust:</strong> David isn't sleeping with one eye open. He falls into a deep, inner tranquility because God alone makes him secure. Apostle Paul teaches similarly in Philippians 4:6-7 about the peace that guards our hearts.</p>
      <p><strong>Jesus Sleeping in the Storm (Matthew 8:24):</strong> Even as the waves swamped the boat, Jesus was at rest. Can you sleep in the storm? If not, are you trying to secure yourself instead of letting God "make you dwell"?</p>
      <p><strong>Tidbit:</strong> The only time the Bible records Jesus sleeping was during the storm on the boat.</p>
	  
	  <p><strong> In peace I will both lie down and sleep, for you alone, O LORD, make me dwell in safety. 
This is remarkable - he's not saying "I'll stay up on guard" or "I'll sleep lightly with one eye open". David trust the Lord to protect him completely because GOD ALONE makes him secure. 
David has inner tranquility and is not tossing and turning in his sleep. </strong></p>

<p><em> Radical trust </em></p>
<p> David is at ease and falls asleep, even though his enemies are seeking to take his life. David is actually in danger of being killed. 
Yet he falls asleep and has complete inner peace because he radically trust in the Lord. David trust the Lord when He told David that he is to be king. David trust the Lord to keep him secure and safe. </p>

<p> A person ought not to trust in himself to fix all of his problems or fix the world. A person is only a sinful broken being. Everything comes from God even sleep itself. 
Look to Jesus as the solution to all of my affliction. </p>


<hr>

<p><em> Apostle Paul teaches similiarly: </em> 
<br><blockquote cite="https://www.esv.org/Philippians+4/">
"Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God." </p>
<p> "And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus." </p>
<p> Philippians 4:6-7 </p>
</blockquote></p>

<hr>

<p><em> Jesus Sleeping in the Storm </em>
<br><blockquote cite="https://www.esv.org/Matthew+8/"> "And behold, there arose a great storm on the sea, so that the boat was being swamped by the waves; but he was asleep." </p>

<p> When they wake Him: <span style="color: red;"> "Why are you afraid, O you of little faith?" </span> (v. 26) </p>
<p> Matthew 8:23-27 </p>
</blockquote>

<hr>

<p><em> Question for us: </em>
<br> Can you sleep in the storm? 
<br> Can you rest when enemies surround you? 
<br> Can you lie down in peace when circumstances scream danger? </p>

<p><em> If not, why not? </em>
<br> Do you trust God + something else? (not "alone")
<br> Are you trying to secure yourself? (not letting God "make you dwell") 
<br> Are you looking for peace in circumstances? (not "in the LORD") 
</p>
<hr>
<p><em> Blessing: God gives us a framework on to walk through life </em>

<ol>
	<li> Although everything is not okay we are able to have inner peace knowing that the Lord has plans for us
	<li> We are in His favor and loving care
	<li> When we cry out in distress, God hears us
	<li> We do not need to worry about confronting enemies because God has set apart the faithful 
	<li> Ability to choose trust over anxiety because God's face shines on us 
	<li> Able to experience joy beyond circumstances because God gives joy 
	<li> Able to resting in perfect peace because God alone keeps us safe
</ol>

<hr>

<p><em> Prayer for sleep: </em>
<br> Although everything is not fine in my life, I might be in danger, I have not solved all of my problems, I am not in a safe place. 
I look to You Lord to keep me secure made true and possible through Jesus’ atoning blood for my salvation. I trust You Lord enough to sleep knowing I am in Your loving care and favor. 
Your salvation is sufficient. I rest in your care and not my own this night. </p>

<p><em> Tidbit: </em> 
<br> The only time the Bible records Jesus sleeping was during the storm on the boat. </p>

<hr>

<p><em> From Distress to Peace </em></p>

<ol>
	<li> "Answer me... in distress you have given me relief"
	<li> "How long will you attack my reputation?"
	<li> "Know that the LORD has set apart the faithful"
	<li> "Be angry but don't sin; reflect and be still"
	<li> "Offer right sacrifices and trust in the LORD"
	<li> "Many ask 'Who will show us good?' - LORD, lift up Your face"
	<li> "You've given me joy greater than harvest abundance"
	<li> "In peace I lie down and sleep - You alone keep me safe"
</ol>

<p> The progression: </p>

<ol>
    <li> Crisis (distress, enemies, slander) 
    <li> Prayer (crying out to God) 
    <li> Confrontation (addressing enemies) 
    <li> Instruction (how to respond rightly) 
    <li> Trust (putting confidence in God) 
    <li> Joy (experiencing God's favor) 
    <li> Peace (resting in God's security) 
</ol>
	
<p> From anxiety to shalom - through trust in God alone </p>
    `
  },

  /* --- PSALM 5 --- */
  
    { label: "Psalm 5:1",
    title: "Words and Groaning",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    conditions: ["false accusation", "seeking guidance", "desire for justice"],
    conditionAngle: "a morning prayer amid deceit and evildoers, asking God to lead and to judge the wicked",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:1</div>
        <div class="verse-content">
          To the choirmaster: for the flutes. A Psalm of David. Give ear to my words, O LORD; consider my groaning.
        </div>
      </div>
    `,
    ref: "ESV",
    insight: `
      <p><strong>Two Levels of Prayer:</strong> David distinguishes between <em>amarai</em> (clear words) and <em>hagigi</em> (internal groaning too deep for expression). God hears both. Groaning is a valid form of prayer.</p>
      <p><strong>Romans 8:26-27:</strong> Apostle Paul teaches that the Holy Spirit intercedes for us with "groanings too deep for words" when we don't know how to pray as we ought.</p>
   <hr> Wind instruments like the flute might have been chosen to accompany this psalm because they sound like groaning/sighing, which match David's internal groaning.
<br> Revised: LORD, listen carefully to my prayer—both what I can say clearly and what comes out as just groaning. Understand the depth beneath my words.
<br> David cannot articulate his prayer completely into words (groaning) and still prays for God to listen/understand:
<br> David request for God to carefully, attentively listen and understand/perceive the meaning behind David's internal sounds/thoughts (groaning) that are too deep for clear words that are wrestling internally in Davids mind and heart.
<hr><p> 
David teaches us that sometimes prayer has two levels:
אֲמָרַי - amarai (words) & הֲגִיגִי - hagigi (groaning)
</p><ol>
<li> Surface level: amarai (words) - what we can articulate (clear specific request)
<li> Deep level hagigi (groaning) - what we can feel but can't fully express
</ol></p><p>
Examples: Anguish too deep for words, longing that defies description, pain that comes out as groans, meditation that is more than thought
Daving teaches that God hears BOTH levels. God hears what we sometimes cannot say clearly. God understands inarticulation. God percieves the heart behind inadequate words. God does not require perfect eloquence. Groaning is a valid form of prayer. 
</p><p>
Prayer is sometimes beyond words. Permission to pray imperfectly. God wants honest faith. 
God invites human beings to honest & raw in prayer. That might just mean your prayer will be multilayered. 
</p><hr><p><em>
Apostle Paul teaches us in the book of Romans that the Holy Spirit helps us translate and pray the groanings too deep for words:
</em></p><blockquote cite="https://www.esv.org/Romans+8/">
"Likewise the Spirit helps us in our weakness. For we do not know what to pray for as we ought, but the Spirit himself intercedes for us with groanings too deep for words. And he who searches hearts knows what is the mind of the Spirit, because the Spirit intercedes for the saints according to the will of God."
Human beings are limited so that we can't always express what we feel because the pain might be too great, desire too intense, need too deep, confusion too complex. The emotions that we feel sometimes overwhelm us to the point we cannot put our words together. 
</blockquote><p>
Romans 8:26-27
</p><p>
Examples: You're so overwhelmed you just sit in God's presence and... sigh. You're in such pain you can only weep and groan. You're so confused you can't even form a coherent request. You're so desperate words feel inadequate.
</p>
David shows:
<br> That's valid prayer. God hears it. God understands it.

<hr>
<details class="study-section">
<summary>Prayer</summary>
<p><em>This restates the same cry above in plain, contemporary words &#8212; not a replacement for it.</em></p>
<p>
LORD, hear my words and consider my groaning &#8212; give attention to my cry, my King and my God, for I pray to no one else. Every morning I bring this prayer to You and watch for Your answer. You are not a God who delights in evil; the boastful cannot stand before You, and You hate what is false. The people around me have no truth in their mouths &#8212; their words flatter even as they plan my ruin. Lead me in Your righteousness because of them; make Your way straight before me, and let them bear the guilt of their own schemes rather than mine. But because of Your steadfast love alone, I will enter Your house and bow toward You in reverence. Let everyone who takes refuge in You sing for joy, sheltered under Your protection &#8212; for You bless the righteous, LORD, and cover them with Your favor like a shield.
</p>
<span class="selah-marker"><em>AMEN</em></span>
</details>
   `
  },
   { label: "Psalm 5:2",
    title: "My King and My God",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:2</div>
        <div class="verse-content">
          Give attention to the sound of my cry, <em>shava</em> (שַׁוַע), my King and my God, for to you do I pray.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Escalation:</strong> David moves from calm words to groaning, and now to a <em>shava</em>—a desperate, loud cry for rescue. He appeals to God as "King" (authority) and "my God" (personal covenant relationship).</p>
      <p><strong>Jesus' Appeal:</strong> On the cross, Jesus cries "My God, my God" to appeal to God's promises even in abandonment. We should do the same in our distress.</p>
    David is escalating - from calm words → to groaning → to CRYING OUT 
<br> שַׁוַע (shava): Desperation , Urgent need , Danger or distress , Loud, vocal outcry (not silent prayer), Call for rescue/deliverance , Life-or-death intensity 
<br> This is NOT casual prayer - it's DISTRESS 
</p><hr><em>
David appeals to God (1/2) 
</em></p><p><em>
my King and my God: 
</em></p><p>
Addressing God as King indicates that although David is to be an earthly King, David also has a King who has authority and power.
<br> Not just "God" (distant, general)  but “my God” (personal, covenant relationship)
<p><em>
Covenant relationship:
</em></p><p>
Promises made to David and the Isrealites. Partner type of relationship. Trust was built over time and God kept His promises.
</p><p>
Jesus addresses God as “my God” when on the cross and truly abandoned, unlike David and all other people. Matthew 27:45
<br> Even when Jesus was truly abandoned He address God as “my God” to appeal to Gods promises. People ought to appeal to Gods promises and be comforted because we are not abandoned. 
</p><p>
KING = Power, Authority, Protection, Resources
<br> GOD = Personal Relationship, Covenant, Devotion 
</p>
When beginning the pray David appeals to Gods royalty over all people and covenant(s) or promises made to His people. 
<p><em>
Davids logic: 
</em></p><p>
I state the facts and address God as Lord and King. Therefore God ought to attend to my prayer. 
<p><em>
Side note:
</em></p><p>
using facts and Gods instruction while honoring God and making appeals to God have overlap with worshiping God. 
<p><em><hr>
David appeals to God (2/2)
</em></p><p>
For to You I Pray - כִּי־אֵלֶיךָ אֶתְפַּלָּל
</p><p>
The reason David prays to God: 
<br> Looking forward to <a href="#psalm-5v4"> Psalm 5, Verse 4 </a><strong> "BECAUSE You are not a God who delights in wickedness" </strong>
</p><p id="reasons-continued">
<em>Reasons continued...</em>
</p><p>
Other gods/idols might tolerate evil, be indifferent to wickedness, or even promote it, but Yahweh is fundamentally opposed to evil.
<br> Therefore David brings his case to the God who hates wickedness, who will judge evil, who cannot coexist with wrongdoing, who will act against the wicked.
</p><p><em>
David is making the case:
</em></p><p>
I'm not going to anyone else, I'm directing my prayer to You, you are my King and my God. Therefore, You should listen. Attend to me and please respond.
<br> It’s also a fact that David is stating. 
<br> David’s prayer has overlap with worshiping God. 
</p><hr><em>
David Uses THREE Different Words for "Listen"
</em></p><p> 
הַאֲזִינָה (ha'azinah) - "Give ear" (careful attention) 
<br> בִּינָה (binah) - "Consider/understand" (perceive deeply) 
<br> הַקְשִׁיבָה (hakshivah) - "Attend" (focus intently) 
</p><p>
David is piling up synonyms to emphasize: "I NEED YOU TO HEAR ME!" 
</p><p>
Jesus offers up prayers and supplication, with loud cries and tears. Jesus was heard by God due to His reverence. 
</p><p>
David Is Teaching Us: Three-Level Prayer Model
<br> Level 1: WORDS (v. 2a) What we can articulate clearly, Specific requests , Coherent thoughts 
<br> Level 2: GROANING (v. 2b) What's beneath the words, Too deep to express clearly Sighs, meditations, longings 
<br> Level 3: CRYING OUT (v. 3) Desperate, urgent, vocal, "HELP! SAVE ME! PLEASE!", Raw emotion, unfiltered need 
</p><p>
All three are valid prayer. God hears all three.
</p>
	
	`
  },
  { label: "Psalm 5:3",
    title: "The Morning Sacrifice",
    image: "watchman.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:3</div>
        <div class="verse-content">
          O LORD, in the morning you hear my voice; in the morning I prepare a sacrifice for you and watch.
        </div>
      </div>
    `,

    insight: `
      <p><strong>The Watchman:</strong> David uses the image of a watchman on a tower—vigilant and patient—waiting for God to act. (Connections: Isaiah 21:6-8, Habakkuk 2:1).</p>
      <p><strong>First Fruits Principle:</strong> Give God the first of your day before the world distracts you. David treats his prayer like the morning sacrifice offered by Israelite priests on the altar.</p>
    
	<p><strong>
I prepare a <u>sacrifice</u>...
</strong></p>
<p>
Although the ESV version uses the word sacrafice it is likely David was preparing and treating his prayer like a sacrafice on the altar.
<br><sub> Romans 12:1, Hebrews 13:15 </sub>
<p> David did this by ordering it formally and carefully according to God's requirments.
</p><p><em>
<img src="altar.png" alt="altar" width="auto" height="200" />
<p> David uses these words to describe how he arrange his prayer:
</em></p><p>
אֶעֱרָךְ־לְךָ (e'erokh-lekha) - "I will arrange/set in order to You"
</p><p>
The root word: עָרַךְ (arakh) was used in three ways in scripture:
</p><p>
<ol>
	<li> To arrange troops in battle formation, to line up for war
	<br><sub> 1 Samuel 17:8, Judges 20:20, Job 6:4.
	<li> To arrange sacrifice on the altar, to lay out offerings before God in proper order
	<br><sub> Leviticus 1:7-8, 1:12, 6:12, 24:8 
	<li> To arrange in proper sequence, to organize systematically
	<br><sub> Psalm 40:5, Job 33:5
</ol>
<hr><p><strong>
...for you and <u> watch</u>.
</strong></p><p>
"<u>Watch/Wait</u>" - וַאֲצַפֶּה (Va'atzappeh)
</p><p>
Root: צָפָה (tzafah) = to watch, look out, spy, keep watch
<br><sub> Isaiah 21:6-8 (watchman on the tower), Habakkuk 2:1, Micah 7:7, 2 Kings 9:17 </sub>
</p><p>
David uses a watchman as an image to describe himself while waiting. 
<br>This means that he will remain vigilant, patient while expecting someone/something.
</p><p>
<img src="watchman.png" alt="Watchman Illustration" width="auto" height="250" />
</p><hr><p>
<p>
David mentions the <strong><u>morning</u></strong> twice. 
</p><p>
Isrealite priest would offer sacrafices according to a daily pattern. 
<br>The pattern was <u>morning</u> and evening/twilight.
<br><sub> Exodus 29:38-42, Leviticus 6:12, Numbers 28:4</sub>
</p><p> 
Again David is treating his prayer like a sacrafice on the altar. 
</p><p>
Morning might be emphasized by David because of <em>other connections</em>.
</p><hr><em>
Other connections 
</em></p><ol>
	<li> First Fruits Principle: Give God the first of your day by before being distracted by work, problems, etc (the world). Instead prioritize God.
<br><sub>Proverbs 8:17, Psalm 63:1</sub>

	<li> New Mercies Each Morning: 
A new day to accept the blessing of the Lord's mercy and favor. 
<br><sub>Lamentations 3:22-23, Psalm 30:5 </sub>

	<li> Preparing to face the days battles: Like putting on armor before battle.
<br><sub>Ephesians 6:11-13</sub>

	<li> Jesus Himself would rise early in the morning to pray.
<br><sub>Mark 1:35 <sub>
</ol><p><em>
Side notes
</em></p><p><ul>
	<li> The "First Fruits Principle" is reflected in the "Word before World, Return to the Word" devotional study method that I personally have used and recommend.
	<li> The mind is most fresh first thing in the morning and can handle deeper study better than later in the day. 
</ul>
	`
  },
 { label: "Psalm 5:4",
    title: "A Holy God",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:4</div>
        <div class="verse-content">
          For you are not a God who delights in wickedness; evil may not dwell with you.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Wickedness (Resha) vs Evil (Ra):</strong> God and evil are completely incompatible. Evil cannot even "lodge" or "sojourn" as a guest with God. Because God is holy, David can have confidence in his prayer against evil.</p>
      <p><strong>Approach through Christ:</strong> As sinful people, we can only approach this holy God through the perfect sacrifice of Jesus Christ, who justifies us (Hebrews 10:10-14).</p>
    
	<p>
	 כִּי (ki) - "For, because" You (God) are...
<br> לֹא (lo) - "Not"
<br> אֵל־חָפֵץ (el-chafetz) - "A God who delights/takes pleasure" in... 
<br> רֶשַׁע (resha) - "Wickedness, wrongdoing, evil": Moral corruption, injustice, violence
<br> רָע (ra) - "Evil, evil person, evildoer"
<br> לֹא יְגֻרְךָ (lo y'gurkha) - "May not dwell with / will not sojourn with": cannot coexist with...
<br> אָתָּה (attah) - "You" (God)
</p><hr><p>
David speaks about God's charecter: <em>God Does NOT Delight in Evil</em>
</p><hr><p>
<em>Both Resha and Ra are mentioned</em>
</p><p>
רֶשַׁע (Resha) - "Wickedness"
<br>An abstract concept: Moral corruption, Wrongdoing, Active evil, Injustice
</p><p>
 רָע (Ra) - "Evil/Evil person"
<br> Can be abstract (evil) or concrete (the evil person/evildoer), The one who practices wickedness, Wickedness personified
</p><p>
Together they cover: the principle of wickedness itself and the practitioner as wickendness personified 
</p><p>
Neither the principle of evil nor the evil person can <u> dwell </u> with God.
</p><p><strong><hr>
evil may not <u>dwell</u>...
</strong></p><p>
 יְגֻרְךָ (Y'gurkha) - <u>Dwell</u>
 <br>Root גּוּר (gur): to dwell, sojourn, stay, lodge, be a guest
</p><p>
Evil isn't even briefly allowed to coexist with God.
<br><sub>Psalm 15:1-2, Psalm 24:3-4, Habakkuk 1:13, Isaiah 59:2, Revelation 21:27
</p><p>
God and Evil are completely incompatable.
</p><hr><p>
כִּי - "For/Because" 
</p><p>
Davids reasoning for praying to God: God and Evil are incompatable
<br><sub> <a href="#reasons-continued"> Reasons continued... </a></sub>
<hr><p>
The way David talks about the Lord shows God's nature which is Holy (completely seprate from evil), morally pure, introlerable to wickedness (sin).
<br><sub>Isaiah 6:3, Leviticus 11:44, 1 John 1:5 </sub>
</p><p>
God's nature demands acting towards evil and David appeals to this fact.
</p><p>
At this point David has completed making his case on why he is coming to the Lord. 
</p><p><hr>
<em>The tension of approaching God as a sinner</em>
<p></p>
At this point it is revealed that God's nature is opposed to sinfulness. We people are sinful creatures.
<br> This creates tension: If God cannot tolerate evil, and we are sinful, how can we approach Him?
<br><sub> Romans 3:23, Isaiah 64:6 </sub>
</p><p>
This is THE central problem the Bible addresses!
</p><p>
During Davids time (Old Testament) this meant making sacrifices and atonement: Levitical system provided temporary covering, Blood sacrifice substituted for the sinner, Ritual cleansing allowed approach to God
<br> <sub>Leviticus 17:11</sub>
</p><p>
There was also covenant relationship during OT times with God's people where God bound Himself to His people. 
<br> The Lord was gracious and provided forgivness to His people.
<br> David trusted in God's covenant mercy.
<br> <sub> Psalm 51:1 </sub>
</p><p>
Lastly in OT times God required a repentant heart (transformation).
<br> <sub> Psalm 51:16-17 </sub>
</p><p>
During our time (modern day) as sinful people we are able to approach God through the perfect sacrafice Jesus Christ.
<br> <sub> Hebrews 10:10-14, Corinthians 5:21 </sub>
</p><p>
This Perfect Sacrafice justifies us sinful people who are faithfull in God. 
<br> <sub> Romans 5:1, Romans 8:1 <sub>
</p><p>
Modern day followers of God (Christians) are in a tranformative state of being made sinless and pure through Christ's sacraficial atonment. Always pure, yet always sinning.
<br> <sub> Philippians 3:9 </sub>
</p><p><hr><p>
<em>Take aways from verse 4</em>

<ul>
	<li> We're called to reflect God's character
	<li> If God doesn't delight in wickedness, neither should we
	<li> If evil can't dwell with God, we must pursue holiness
</ul>
<sub> 1 Peter 1:15-16 </sub>
<ul>
	<li> God's holiness is absolute
	<li> Have confidence in our prayer against evil by trusting the Lord (faithfullness)
	<li> We can appeal to God's character: "God, You hate wickedness - so please act against this evil!"
	<li> Take sin seriously 
</ul>
<sub> Hebrews 12:14 </sub>
</p><hr><p>
<em>Looking forward</em>
</p><p>
David is confident trusting the Lord (faithfullness). And in his faith David is about to complain about wicked people in verses 5-10.
</p><p>
In verse 10 David will then ask God to judge the wicked people and talk about the contrast of the righteous (himself) and wicked people.
</p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
	
	`
  },
{ label: "Psalm 5:5",
    title: "The Boastful Shall Not Stand",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:5</div>
        <div class="verse-content">
          The boastful shall not stand before your eyes; you hate all evildoers.
        </div>
      </div>
    `,
    insight: `
      <p><strong>Shall Not Stand:</strong> This implies standing before royalty or authority. The boastful are barred from God's presence and court. Through Christ, however, God's wrath was poured out on Jesus so we could be justified to stand before Him.</p>
      <p><strong>Prayer:</strong> Lord God Heavenly King, I bring this situation before You because You hate wickedness... I come not as an evildoer, but as Your servant seeking Your righteousness.</p>
    
	<p><strong>
"The Boastfull..."
</p></strong>
<u>Boastful</u> - הוֹלְלִים (hol'lim) 
<br> Root: הָלַל (halal)
</p><p>
The people who are looking to their own abilities/wisdom/power instead of God. Who are acting presumptuously before God, showing no restraint or fear of God.
<br> The people being reckless in their wickedness who exalt themselves rather than submitting to God. Who act like madmen by being uncontrollable and unreasonable. 
</p><p>
The boastful are morally/spiritually insane because they are foolish enough to think they can stand before God unrepentant. 
<br>They are arrogant enough to present themselves boldly in wickedness and assume God will tolerate them.
<br><sub> 1 Samuel 21:13-15, Ecclesiastes 7:7, Ecclesiastes 2:2, Isaiah 44:25
</p><p>
David is most likely talking about his advesaries who seek to kill him (Absolam and others) who are in opposition to God. 
<br> In modern day times this would mean non Christians. 
</p><p><hr><strong>
"Shall Not Stand..."
</strong></p><p>
לֹא־יִתְיַצְּבוּ (Lo-yityatzvu)
<br> Root: יָצַב (yatzav)
</p><p>
Present oneself voluntarily, standing before royalty/authority, taking position.
<br><sub>Genesis 18:22, 1 Kings 10:8, Jeremiah 15:19, Deuteronomy 10:8</sub>
</p><p>
The boastful cannot present themselves before God.
<br> They will not be allowed to stand in His presence.
<br> They have no access to God's court.
<br> They are barred from His presence.
</p><hr><p><strong>
"Before Your Eyes..."</strong><p> 
לְנֶגֶד עֵינֶיךָ (L'neged eineikha)
<br> לְנֶגֶד (l'neged) - in front of, before, opposite, in the sight of
</p><p>
Not hidden but in full view.
</p><p><hr><strong>
"You Hate..."</strong> 
</p><p>
שָׂנֵאתָ (Saneita)
<br> Root: שָׂנֵא (sane) - to hate, to be hostile toward, to be an enemy of
</p><p>
God's hatred is a moral opposition and not just arbitrary dislike by being activly hostile and not passive just indifferent.
<br> Incompatibile with His nature (Holy rejection).
<br><sub><a href="#reasons-continued"> God is fundemantally opposed to Evil </a></sub>
</p><p>
This is a judicial response by God where righteous judgment against evil occurs.
</p><p>
This means God is actively opposed to evildoers and cannot tolerate workers of iniquity.
<br> Because of this, God will act against them in judgment, where there is no neutrality. 
</p><p>
God hates evil and evildoers.
</p><hr><p><strong>
"Workers of Iniquity"</strong> 
<br> פֹּעֲלֵי אָוֶן (Po'alei Aven)
</p><p>
This phrase appears FREQUENTLY in the Psalms:
<br>Psalm 6:8, Psalm 14:4, Psalm 28:3, Psalm 36:12, Psalm 92:7, 9 
</p><p>
פֹּעֵל (po'el) = worker, doer, practitioner
<br> Not just occasional sin, but habitual practice. Professional evildoers who make a business of wickedness.
</p><p>
אָוֶן (aven) = iniquity, wickedness, trouble, mischief
<br> Comprehensive term for moral evil. Implies both the evil itself and the trouble it causes. Often associated with deception, violence, injustice.
</p><p>
Workers of iniquity are people who habitually practice wickedness as their way of life specializing in evil. 
<br> Those whose occupation is wrongdoing: professional evildoers.
</p><p>
Examples: scam artist, corrupt politician/judges/police, exploitative landowners, usurers, false prophets and witches, prostotutes
</p><p><hr>
<em> Usury </em> 
</p><p>
נֶשֶׁךְ (nešek): A Bite
<br> תַּרְבִּית (tarbit): Increase/Multiplication
</p><p>
The compounding nature of debt. The usurer "works" by doing nothing—letting time and the debtor's desperation "multiply" their own wealth.
</p><p>
Like a snakebite, the initial wound is small, but the "venom" (accruing interest) eventually spreads and destroys the person’s entire livelihood.
<br><sub> Exodus 22:25, 25:36–37, 23:19–20, Ezekiel 18:13<sub>
</p><p>
Ancient Isrealites viewed any loan with interest to a brother Isrealite as אָוֶן (ʾāwen)—vanity or "empty" gain that carries a curse.
<br> The only time that interest was acceptable was if it was to a foreigner and a commercial loan (as a method for the foreigner to make money).
</p><p>
The view on interest changed over time to the (non)secular world and to modern Christians. 
<br> The secular world viewing it as "the price for money". Islam labeling it as Haram. In Judaism Torah law (Halakha), forbids interest to other Jews without a partnership agreement. 
<br> Christians viewing it as conditional (if the interest is fair it is not considered sinful). John Calvin spearheaded this sentiment. 
</p><p><hr>
<em> Verse 4 and 5 together </em>
</p><p>
<strong>"The boastful may not stand before Your eyes"</strong> (their inability)
<br><strong> "You hate all workers of iniquity" </strong> (God's response)
</p><p>
The wicked cannot access God's presence because God hates them (actively opposes) by being Holy/seperate.
</p><p>
<img src="John_Martin_The_Creation_of_Light.jpg" alt="John_Martin_The_Creation_of_Light" width="auto" height="500" />
<br> John Martin "The Creation of Light"
</p><p><hr>
<em>David appeals to God continued...</em>
</p><p>
In verse 2 David appealed to God's covenental relationship with himself by addressing God as Lord and King, therefore God ought to attend to his prayer.
<br> In verse 4 David appeals to God because God is in active opposition to evil. 
<br> Now in verse 5 David is appealing to God because he can himself present himself before God not as an evildoer.
</p><p>
While his wicked enemies cannot stand before God. 
<br> Therefore God will act against them, not him because he aligns himself with God. 
<br> His enemies align themselves with wickedness. God hates wickedness and those who practice it.
<br> Therefore God will judge David's enemies.
</p><p>
Appeals to God in the same manner elsewhere: Psalm 1:5, Malachi 3:2, Revelation 6:15-17, Romans 1:18, 30
</p><p><hr>
<em>The Difficult Truth: God Hates</em>
</p><p>
The modern world is discomforted by "God Hates"
</p><p>
Our culture says:
<br> "God is love" (true - 1 John 4:8)
<br> "God loves everyone" (true - John 3:16)
<br> "God doesn't hate anyone" (NOT what the Bible says)
</p><p>
Scripture clearly teaches that God hates sin and also evildoers / workers of iniquity.
</p><p><hr>
<em> How to Reconcile with This? </em>
</p><p>
God's Love and Hate Are Both Holy.
</p><p>
God loves righteousness → Therefore He hates wickedness
<br> God loves His creation → Therefore He hates those who destroy it through evil
</p><p>
You cannot love good without hating evil.
<br> You cannot love the innocent without hating those who harm them.
<br> You cannot love justice without hating injustice.
</p><p><hr>
<em> God's Hatred Is Moral, Not Arbitrary </em>
</p><p>
God doesn't hate capriciously like humans do because His hate is not based on personal offense, preferences, or emotions getting out of control.
<br> God's hatred is a moral response to evil in the form of judicial opposition to wickedness.
<br> God's hatred is righteous anger at injustice and a Holy rejection of what contradicts His nature.
</p><p><hr>
<em>Mercy</em>
</p><p>
"Have I any pleasure in the death of the wicked, declares the Lord GOD, and not rather that he should turn from his way and live?"
<br><sub> Ezekiel 18:23 </sub>
</p><p>
While God hates those who practice evil habitually.
<br> He still offers mercy and a Way out (salvation).
</p><p>
God desires that the wicked repent of their evil ways. 
<br> This gives the evildoers a future possibility to be recieved by God.
</p><p><hr>
<h4><em>The Good News of Our Atoning Salvation</em></h4>
</p><p>
In Christ Jesus' atoning death, God's Wrath Was Satisfied.
</p><p>
"But God shows his love for us in that while we were still sinners, Christ died for us. Since, therefore, we have now been justified by his blood, much more shall we be saved by him from the wrath of God. For if while we were enemies we were reconciled to God by the death of his Son, much more, now that we are reconciled, shall we be saved by his life."
<br><sub> Romans 5:8-10 </sub>
</p><p>
But through Christ God's wrath was poured out on Jesus, justifying our status as sinful and evildoing people as justified and able to present ourselves before God.
</p><p><hr>
<em>Prayer</em>
</p><p>
As part of a petition of prayer we are able to appeal to God's covenenantal relationship by addressing God as Lord and King. 
<br> Appealing to God because God is in active opposition to evil.
<br> And appealing to God because we are able to present ourselves before God not as an evildoer.
</p><p>
"Lord God Heavenly King, I bring this situation before You because You hate wickedness, and I ask You to oppose [wickedness/situation]. 
<br> I come before You not as an evildoer, but as Your servant seeking Your righteousness. 
<br> I appeal to the covenant You have made with Your people, trusting that You are faithful to Your word. 
<br> Amen."
</p><p><hr>
This sets up David's coming petition for God to judge his enemies in verse 10.
</p>

  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
	
	`
  },
 { label: "Psalm 5:6",
    title: "The Bloodthirsty and Deceitful",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:6</div>
        <div class="verse-content">
          You destroy those who speak lies; the LORD abhors the bloodthirsty and deceitful man.
        </div>
      </div>
    `,

    insight: `
      <p><strong>Escalation of Judgment:</strong> David uses strong language—destruction and abhorrence. God's judgment isn't just a punishment; for those 
	  who breathe out lies and sow discord, it is complete (Proverbs 6:16-19).</p>
      <p><strong>Structure:</strong> David establishes God's nature (Holy), God's hate (Evil), and God's action (Destruction). 
	  This sets up his plea for God to act against his enemies in the coming verses.</p>
 





 
<div class="tooltip">
		<strong>You Destroy...</strong>
<span class="tooltiptext">

<span class="hebrew-row">
	<span class="hebrew-text" dir="rtl">תְּאַבֵּד</span> 
	<span class="transliteration">(t'abbed)</span>
</span>

<span class="definition-list">
	<span dir="rtl">אָבַד</span> — (avad): to perish, be destroyed, be lost<br>
</span>

<p class="usage-note">Piel form (intensive/causative) - "You cause to perish / You destroy utterly" </p>
<span class="tt-divider"></span>

<small class="references">
	Parallel Occurences: Deuteronomy 8:19-20, Proverbs 19:9, Psalm 1:6, Psalm 37:20, Psalm 73:27
</small>
</span> </span> </div>

<p>
David starts using stronger language. He is talking about complete destruction, not just a punishment. 
</p>

<hr>

<span class="tooltip"><strong>Those who speak...</strong><span class="tooltiptext">
<span dir="rtl" style="font-size: 1.2em">דֹּבְרֵי</span> - (dov'rei)
<br>Root: <span dir="rtl">דָּבַר</span> - (davar) <small>to speak, say, talk</small>
<br><small>Participle plural - "those who speak / speakers"</small>
</span></span>

<span class="tooltip"><strong>Lies</strong><span class="tooltiptext">
<span dir="rtl" style="font-size: 1.2em">כָזָב </span>: (kazav) - lies, falsehood, deception
</span></span>

<p>

David is not talking about people who lie sometimes. He is talking about habitual liars and professional deceivers.
As an ongoing practice those who are lying make the lies their buisness and cannot be trusted.
</p><p>

The types of lying implied are:
 False testimony (bearing false witness), 
Slander (lying about others to harm them), 
Deception (lying to gain advantage), 
Breaking promises (lying about commitments). 
</p><p>

God destroy liars because lying:
 Destroys trust (foundation of community),
Perverts justice (false testimony condemns the innocent),
Harms reputation (slander destroys people),
Violates covenant (God is truth; lying opposes His nature).
</p><p>

Lying is a violation of God's ninth commandment:
<br><strong>"You shall not bear false witness against your neighbor."</strong>
<sub>Exodus 20:16</sub> 
</p><p><hr>

Things the LORD hates:
<br><strong>"There are six things that the LORD hates, seven that are an abomination to him: haughty eyes, a <u>lying tongue</u>, and hands that shed innocent blood, a heart that devises wicked plans, feet that make haste to run to evil, a <u>false witness who breathes out lies</u>, and one who sows discord among brothers."</strong><sub>Proverbs 6:16-19</sub>
</p><p>

Notice: "Lying tongue" AND "false witness" BOTH listed among things God hates!
</p><p>

Connection to David's Situation:
Remember Psalm 4:2 -
"How long will you turn my honor to shame? How long will you love worthless things and pursue lies?"
</p><p>

David's enemies are: Slandering him (speaking lies about him),
Bearing false witness (making false accusations),
Spreading deception (lying to turn people against him).
</p><p>

David is saying:
"LORD, You destroy those who speak lies."
"My enemies speak lies."
Therefore You will destroy my enemies!
</p><hr>

<span class="tooltip">
<strong>Abhors...</strong>
<span class="tooltiptext">
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">יְתָעֵב</span> 
<span class="transliteration">(Y'ta'ev)</span>
</span>
<span class="definition-list">
<span dir="rtl">תָּעַב</span> — (ta'av): to abhor, detest, loathe, regard as abominable<br>
</span>
<p class="usage-note">Piel form (intensive) = "utterly abhors"
<span class="tt-divider"></span>
<small class="references">
Parallel Occurrences: Leviticus 26:11, 30, Psalm 119:163, Amos 6:8, Zechariah 11:8
</small>
</span> </span>

<p>
David escalates Gods hate in verse 5 to a more specific type of evildoer in verse 6.
</p><p>
Hate (שָׂנֵא - sane) = strong opposition, hostility
<br> Abhor (תָּעַב - ta'av) = even stronger - visceral disgust, loathing, revulsion
</p><p>
Abhor conveys more than an intellectual disapproval. 
It conveys a visceral disgust of loathing, revulsion to point of not being able to stand the sight of something.
This is similiar to smelling something rotten and recoiling or 
seeing something vile and turning away in disgust. It's a 
physical reaction to something repulsive.
</p><p>
God's response to bloodshed and deceit is not 
just "I disagree with this", 
but "I am utterly disgusted by this.
 I loathe this with every fiber of My being, and 
 this is completely abominable to Me".
 
</p><hr>

<span class="tooltip">
<strong>Man of Bloodshed...</strong>
<span class="tooltiptext">
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">אִישׁ־דָּמִים</span> 
<span class="transliteration">(Ish-Damim)</span>
</span>
<span class="definition-list">
<span dir="rtl">אִישׁ</span> — (ish): man, person<br>
<span dir="rtl">דָּמִים</span> — (damim): blood, bloodshed (plural of <span dir="rtl">דָּם</span>)<br>
</span>
<p class="usage-note">Someone guilty of violence, murder, shedding innocent blood
<span class="tt-divider"></span>
<small class="references">
Parallel Occurrences: 2 Samuel 16:7-8, Psalm 26:9, Psalm 55:23, Psalm 59:2, Proverbs 29:10
</small>
</span> </span>

<p>
Someone guilty of violence, murder, shedding innocent blood. 
Not just one murder, but multiple. 
This is habitual violence and the guilty killer has saturated their hands in blood.
</p><hr>

<span class="tooltip">
<strong>Deceit...</strong>
<span class="tooltiptext">
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">מִרְמָה</span> 
<span class="transliteration">(Mirmah)</span>
</span>
<span class="definition-list">
Root: <span dir="rtl">רָמָה</span> — (ramah): to deceive, betray, deal treacherously
</span>
<span class="tt-divider"></span>
<small class="references">
Parallel Occurrences: Jeremiah 9:6, Psalm 10:7, Psalm 43:1, Proverbs 12:5, Proverbs 12:17
</small>
</span> </span>

<p>
This is MORE than just lying. The difference is that lying is speaking falsehood, 
while deceit is actively scheming to trick or betray someone. The deciever plots, plans, schemes, betrays, and commits fraud.
This is usually calculated or planned out. 
</p><p>

כָזָב (kazav) = lies, falsehood (speaking what's untrue)
<br> מִרְמָה (mirmah) = deceit, treachery, fraud (scheming, plotting, betraying)
</p><p>

Examples of Deceit include:
<ul>
<li>Jacob deceiving Isaac (Genesis 27) - pretending to be Esau
<li>Laban deceiving Jacob (Genesis 29) - giving Leah instead of Rachel
<li>Potiphar's wife (Genesis 39) - false accusation against Joseph
<li>Delilah deceiving Samson (Judges 16) - betraying him to the Philistines
<li>Absalom's conspiracy (2 Samuel 15) - plotting against David through deception
</ul>

</p><hr>

"Man of Bloodshed AND Deceit"</strong> - אִישׁ־דָּמִים וּמִרְמָה (ish-damim u'mirmah)
</p><p>

These often go together because violent people use deceit to accomplish their evil and deceitful people often end up shedding blood when schemes fail.
</p><p>

Examples of both together:
</p><p>

<ul>
<li>Cain (Genesis 4):
<ul>
<li>Deceit: "Am I my brother's keeper?" (lying about what happened)
<li>Bloodshed: Murdered Abel
</ul>
<li>David and Uriah (2 Samuel 11):
<ul>
<li>Deceit: Tried to cover up his sin through trickery
<li>Bloodshed: Had Uriah killed
</ul>
<li>Jezebel and Naboth (1 Kings 21):
<ul>
<li>Deceit: False witnesses, fake trial
<li>Bloodshed: Naboth stoned to death based on lies
</ul>
<li>Herod and John the Baptist (Mark 6):
<ul>
<li>Deceit: Herodias's scheme through her daughter
<li>Bloodshed: John beheaded
</ul></ul></p><hr>

<span class="tooltip">
<em>Way of the Path</em>
<span class="tooltiptext">
<span class="definition-list">
Sin is often described as a "Path" (derek). The momentum comes from the fact that paths are easy to follow and hard to leave once you’ve started running.

<p><strong>"The way of the wicked is like deep darkness; they do not know what makes them stumble."</strong> 

</p><p> The idea is that once you enter the "dark path," the momentum of your movement ensures you will hit the next obstacle because you’ve lost the ability to see clearly.

</p></span><span class="tt-divider"></span>
<small class="references">Proverbs 4:19</small>
</span> </span>

<p>
Lie → eventually shed blood
<br>Deceive → eventually commit violence
<br>Bear false witness → cause innocent deaths
</p><p>

The Lord Hates interconnected evils: 
<br><strong>"There are six things that the LORD hates, seven that are an abomination to him: haughty eyes, a lying tongue, and hands that shed innocent blood, a heart that devises wicked plans, feet that make haste to run to evil, a false witness who breathes out lies, and one who sows discord among brothers."
</strong><br><sub> Proverbs 6:16-19 </sub>
</p><p>

The numerical structure of Proverbs "Numerical Proverb" (x and x+1), is a poetic way of saying 
"this list is complete and climactic."

</p><p><hr>

<em>Escelation/Intensification</em>

</p><p>
David escalates God's hate using a poetic parallel sentence structure.
</p><p>

The relationship intensifies between <strong>"You destroy those who speak lies"</strong> and <strong>"The LORD abhors the man of bloodshed and deceit"</strong> 
by both expressing God's judgment, but "Abhor" adds the emotional dimension. 
</p><p>

<strong>"Those who speak lies"</strong> parallels <strong>"Man of bloodshed and deceit"</strong> because lies and deciet are in the same category but deceit is an intensification of lies. 
The same escelation is applied to violence and bloodshed.
</p><p>

Together God destroys liars and God abhors violent deceivers. The second is even worse than the first.

</p><p><hr>

<em> Building a Case (1/2) </em>
</p><p>

Building on verses 4-6, what David Is Really Saying:
<br>“You don't delight in wickedness; evil cannot dwell with You.”
<br>“The boastful can't stand before You; You hate evildoers.”
<br>“You destroy liars; You abhor violent deceivers.”
</p><p>

Progression of God's character: His emotions, and then to action. God’s character is holy/opposed to evil. God's emotion is hate towards evildoers. God's action is to destroy them. God’s emotions progress even stronger abhor rather than hate.
</p><p>

David is establishes his confidence in God because his enemies are liars, violent and deceitful. Therefore God will destroy them because that is what He does to such people. 
</p><p>

It is likely that David knows what the Lord hates because he was able to draw from a shared Oral Tradition. In the ancient world, there were standard pithy sayings, ethical maxims, and instructions used to train royalty and priests called "wisdom" (Hebrew: Chokhmah), which was a specific genre of literature and speech. The origins of David’s wisdom likely comes from the Laws of Moses, patriarchs, and sages of the east, all sythesized with the help of the Holy Spirit. 
</p><p>

David gets more specific about the wicked by going from speaking generally "workers of iniquity" / "boastful" to those who speak lies, guilty of bloodshed, who practice deceit. David is specific because the Lord destroys the exact same type of people that are persecuting him. David is building his case to bring to the Lord in prayer. 
</p><p>

There were many instances in Davids lifetime that he had to face liars, violence, and deceit.
<br>
Instances: Saul's Pursuit, Absalom's Rebellion, Doeg and the Priests of Nob, Shimei's Curses

</p><p><hr>

<em>New Testiment Connections: Christians and Sin</em>
</p><p>
Liars and murders are mentioned as condemned as a final judgment in Revelation 21:8.
</p><p>
In John 8:44 when Jesus was speaking to a group of Jewish leaders and people who had gathered in the Temple treasury. Jesus characterizes the devil as a murder and the father of lies. 
Therefore those who practice murder and lying reveal that their true father is the devil instead of God.
</p><p>
In the Book of Ephesians 4:25 Christians are called to put away lies, speak truth, and be trustworthy:
<br><strong>"Therefore, having put away falsehood, let each one of you speak the truth with his neighbor, for we are members one of another."</strong> 
</p><p>
<em>Christians belong to the God of truth who abhors lies.</em> 
</p><p>
Lying belongs to the "old self" - the person we were before Christ:
<br><strong>"Do not lie to one another, seeing that you have put off the old self with its practices and have put on the new self, which is being renewed 
in knowledge after the image of its creator."</strong> <sub>Colossians 3:9-10</sub>
</p><p>
<strong>"For 'Whoever desires to love life and see good days, let him keep his tongue from evil and his lips from speaking deceit. Let him turn away from evil and do good; 
let him seek peace and pursue it.'"</strong> <sub> 1 Peter 3:10-11 </sub>
</p><p>
To love life keep tongue from evil, lips from deceit, and turn from evil.
To do the opposite brings God's judgment (destruction/abhorrence).
</p><p><hr>
<em>Building a Case (2/2)</em>
</p><p>
David is building to his petition for God to act against his enemies.
<br> v. 4 - You don't delight in wickedness; evil can't dwell with You (God's character)
<br> v. 5 - The boastful can't stand before You; You hate evildoers (God's emotion)
<br> v. 6 - You destroy liars; You abhor violent deceivers (God's action + stronger emotion)
</p><p>
Here's who God is (holy)
<br>Here's what God hates (evil)
<br>Here's what God does (destroys the wicked)
<br>Therefore (coming in later verses): Act against my enemies!
</p><hr>

  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
	
	`
  },
  { label: "Psalm 5:7",
    title: "",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:7</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`But I, through the abundance of your steadfast love,<br>will enter your house.<br>I will bow down toward your holy temple<br>in the fear of you.<br><small>(ESV)</small>`],
      KJV: [`But as for me, I will come into thy house<br>in the multitude of thy mercy:<br>and in thy fear will I worship<br>toward thy holy temple.<br><small>(KJV)</small>`],
      NASB: [`But as for me, by Your abundant lovingkindness<br>I will enter Your house,<br>At Your holy temple I will bow<br>in reverence for You.<br><small>(NASB)</small>`],
      NIV: [`But I, by your great love,<br>can come into your house;<br>in reverence I bow down<br>toward your holy temple.<br><small>(NIV)</small>`]
    },

    insight: `
<p><em>The Contrast of The Wicked and David</em></p>

<p>The Wicked are...</p>
<ol>
<li> Evil 
<li> The boastful 
<li> Workers of iniquity 
<li> Those who speak lies 
<li> Men of bloodshed and deceit 
</ol>

<p> 
These wicked people cannot stand before God or even dwell with Him temperoraily. 
These wicked people are barred from His prescence. These wicked people are arbored and destroyed.
<br><sub>Psalms 5:4-6</sub>
</p>

<div class="tooltip">
<strong>But I,</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">וַאֲנִי</span> 
<span class="transliteration">(va'ani)</span>
</span>		
<span class="definition-list">
<span dir="rtl">אָבַד</span> — "But as for me / But I"<br>
</span>
	<p class="usage-note"> וְ (v') = and, but / אֲנִי (ani) = I / Emphatic contrast - <em>"But I (in contrast to them)</em>"
</div>				
</span> 
</span> 

(David) will...
	
<ol>
<li> Enter the Lords house
<li> Bow down toward Your temple
<li> Approach God's holy temple
<li> Access God's presence
<li> Display reverence/fear of God
<li> Worhip God
</ol>

<p>
<em>The key to the door of God</em>
</p>

<p>
David can enter the Lords presence when the wicked cannot. This is not because David is sinless, earned/deserves it or is better than anyone else.
<br> David can enter because God opens the door in His abundant mercy and steadfast love. 
<br> The covenant/promises made with His people atones for Davids sin, granting access to God's prescence.
<br><sub> Ephesians 2:4-5, Hebrews 4:16 </sub>
</p>
<hr>
<p>
<div class="tooltip">
<strong>is in the Abundance</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">בְּרֹב<span> 
<span class="transliteration">(b'rov)</span>
</span>		
<span class="definition-list">
<span dir="rtl">בְּ</span> (b') — "in, through, by means of"
<br> <span dir="rtl">רֹב</span> (rov) — "abundance, multitude, greatness, wealth"
</span>
</div>				
</span> 
</span> 

 of Your/(God's) 
  
<div class="tooltip">
<strong>Steadfast Love.</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">חֶסֶד<span> 
<span class="transliteration">(Chesed)</span>
</span>		
<span class="definition-list">
<span dir="rtl">חֶסֶד</span> — "Steadfast Love" 
<br>No single English word captures it fully.
<br>Translation attempts: Steadfast love, Lovingkindness, Unfailing love, Covenant love, Loyal love, Mercy
</span>
</div>				
</span> 
</span> 
</p>


<p><em>Steadfast Love — חֶסֶד (Chesed)</em></p>
<p>

God's Love towards His people is based on covenant relationship and it is not arbitrary or emotional. 
The Lord is committed, and obligated to love His people because He has bound Himself to His people with promises/covenants. 
The Lords promises are able to be charecterized as steadfast or unfailing because of the Lords history of upholding His covenants. 
</p><p>

The Lords promises do not change based on circumstances and they are reliable, constant, and enduring. 
The Lords promises are not dependent on the recipient's worthiness. The person recieving Gods love is not doing anything apart from accepting and recieving God's love.
The Lords love is loyal because it combines affection with commitment. 
</p><p>

<em> We recieve God's heart and God's promise </em>
</p><p>

People are full of sin (even David) and we do not deserved the Lords favor. 
Yet the Lord shows compassion instead of judgement. By doing so God is being mercifull and granting us grace which is going beyond what's required. 
</p><p>

This is something that we can model towards other people when being merciful. We can do this by granting people grace by being merciful beyond what is required instead of judgemental.
</p><p>

The Lord is abounding/wealthy in chesed. Delights in chesed. Chesed is paired with faithfulness and the Lords covenant promises. 
<br> Chesed means forgiving/pardoning iniquity. Chesed is new every morning and extends into eternity. 
<br><sub>Exodus 34:6-7, Psalm 136, Lamentations 3:22-23, Micah 7:18-20</sub>
</p>
<p><small>
Biblical Usage of "Abundant Chesed": Psalm 51:1, Psalm 69:13, Psalm 106:7, Numbers 14:18-19 
</p></small>
<p>
This Anticipates the Gospel by giving us a preview for what the Christ Jesus does for us.
<br> The same logic is found in Ephesians 2:4-5 and Hebrews 4:16.
</p>
<p> 
Ephesians 2:4-5:"But God, being rich in mercy, because of the great love with which he loved us, even when we were dead in our trespasses, made us alive together with Christ—by grace you have been saved."
<br> Hebrews 4:16: "Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need."
</p>
<p>
We can approach God NOT because we're worthy, but because of HIS abundant mercy/love.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
</p>
<hr>

I will 
<div class="tooltip">
<strong>enter your house</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl">אָבוֹא בֵיתֶךָ<span> 
<span class="transliteration">(bô' bayiṯ)</span>
</span>		
<span class="definition-list">
<span dir="rtl">בַּיִת</span> — (bayit) "house" 
<br>In Davids time house possibly refered to: the tabernacle, the future temple in Davids vision, 
or generically speaking as a term for "God's dwelling place"
</span>
</div>				
</span> 
</span> 
<br><br>

"House" possibilities: 

<div class="tooltip">
the tabernacle
<span class="tooltiptext">	
<span class="definition-list">
The portable sanctuary where God's presence dwelt
<br> In Jerusalem (eventually)
</span>
</div>				
</span> 
</span>,  

<div class="tooltip">
the Future Temple in David's vision
<span class="tooltiptext">		
<span class="definition-list">
David wanted to build God's house (2 Samuel 7)
<br> God said Solomon would build it
<br> David may be speaking prophetically/anticipatorily
</span>
</div>				
</span> 
</span>, or

<div class="tooltip">
generic term for "God's dwelling place"
<span class="tooltiptext">		
<span class="definition-list">
Wherever God meets with His people
<br> The place of worship and sacrifice
</span>
</div>				
</span> 
</span> 

<p>
Most likely: The tabernacle/place of worship in David's day, with forward-looking temple imagery.
</p>
<p>
David speaks of approaching God and entering His house confidently. David has access to God's house and can approach the holy place. 
<br> This is the privilege of the covenant relationship based on God's chesed!
</p>
<br>
I will

<span class="tooltip">
    <strong> bow down </strong>
    <span class="tooltiptext"> <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֶשְׁתַּחֲוֶה</span> <span class="transliteration">(Eshtachaveh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">שָׁחָה </span> — (shachah) "Bow Down"
            <br>to bow down, to worship, to prostrate oneself
            <br>
                Physical action: Falling on one's face, Full body prostration, Total submission, Reverence and humility
                <br> Spiritual meaning: Worship, Submission to authority, Acknowledging God's supremacy, Honoring God's holiness
            <span class="tt-divider"></span>
            <small>Genesis 18:2, Exodus 34:8, 1 Kings 1:31, Matthew 2:11</small>
        </span>
    </span>
</span>

<span class="tooltip">
    <strong> toward your holy temple </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֶל־הֵיכַל־קָדְשְׁךָ</span> <span class="transliteration">(...)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">הֵיכָל </span> — (heikhal) temple, palace, large/grand building
            <span class="definition-list">
                <span dir="rtl">קֹדֶשׁ </span> — (qodesh) holiness, holy, sanctuary
                <br>Together: "Your holy temple"
            </span>
        </span>
    </span>
</span>


<p>
Toward (אֶל - el) possibly means physical direction or approaching in worship.
<ul>
<li> David praying from a distance facing toward the temple/tabernacle. The same way the prophet Daniel did. 
<br><small>"...windows were open in his upper chamber toward Jerusalem. 
He got down on his knees three times a day and prayed and gave thanks before his God" (Daniel 6:10)</small>

<li> Approaching in worship by moving toward the temple and coming into God's presence progressively as a motion of approach.

<li> Entering God's house and then bowing down in the direction of the holy place (the inner sanctuary where God's presence dwells).
</ul>


<div class="tooltip">
    <strong> in the fear of you </strong>
    <div class="tooltiptext"> <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">בְּיִרְאָתֶךָ</span> <span class="transliteration">(...)</span>
        </span>    
        <span class="definition-list">
            <span dir="rtl">יִרְאָה </span> — (Yir'ah) "Fear" 
            <br>This word has a RANGE of meaning
            <ol>
			<li> Terror/Dread (in some contexts): fear of danger, being afraid
			<li> Reverence/Awe (most common in worship contexts): reverential fear, holy awe, respect mixed with wonder, recognition of God's majesty and holiness
			<li> Obedience/Submission: "Fear of the LORD" = living in obedience to God, which is a practical response to God's authority
            </ol>
            <hr> 
            <small>Proverbs 1:7, Proverbs 9:10, Psalm 111:10, Ecclesiastes 12:13</small>
        </span>
    </div> 
</div>  
<p>
David means to be in reverent awe before God's holiness by trembling in wonder at being allowed access.
David does this as a humble recognition of God's majesty and to be respectful during worship before the King.
Which is a paradox because David approaches boldly at the same time. David is confident and reverent. 
</p>
<p>
<em>The paradox of being Chesesed and in Fear</em>
</p>
<p>
David has a balance of both chesed and fear. 
Not treating God casually yet not being too afraid to approach. Instead coming near with confidence and awe. 
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
</p>
<hr>
<p>
There is almost an exact NT parallel in Hebrews 10:19-22: confidence to enter the holy place(s), through or based on chesed in the form of 
sacraficed flesh, approach or draw near, in the full assurance of faith or in steadfast love, with reverence and awe or fear.
</p>
<p>
The same theology is seen in Ephasians 3:12: Access based on God's grace, not our merit
</p>
<p>
In Psalm 73:28 there is a similiar idea (Asaph):
"But for me it is good to be near God; I have made the Lord GOD my refuge, that I may tell of all your works."
</p>
<p>
<em> Being near God is the privilege of those who trust Him </em>
</p>
<p>
Verse 5 establishes clear theological foundations of:
<ul>
<li> Access to God is by grace alone (chesed), not merit
<li> God's covenant love is abundant (overflowing, more than enough)
<li> The righteous and wicked are distinguished by relationship with God, not inherent goodness.
</ul>
</p>
<p>
Comparing two theological frameworks about grace: <a href= "Theology.html" >[Roman Catholic/Lutheran] </a>
</p>
<p>
This verse anticipates the gospel message, which is the paradox of approaching God as a sinner. 
What a great privilege and blessing it is to receive God's presence and worship Him through the blood of Christ. 
<br><sub> Hebrews 4:16, Ephesians 2:4, Hebrews 10:19, Hebrews 12:28 </sub>
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN & AMEN</em> ]
  </span> 
</p>
` 
   },
   { label: "Psalm 5:8",
    title: "A Double request to the Lord",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:8</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Lead me, O LORD, in your righteousness<br>because of my enemies;<br>make your way straight before me.<br><small>(ESV)</small>`],
      KJV: [`Lead me, O LORD, in thy righteousness<br>because of mine enemies;<br>make thy way straight before my face.<br><small>(KJV)</small>`],
      NASB: [`O LORD, lead me in Your righteousness<br>because of my foes;<br>Make Your way straight before me.<br><small>(NASB)</small>`],
      NIV: [`Lead me, LORD, in your righteousness<br>because of my enemies—<br>make your way straight before me.<br><small>(NIV)</small>`]
    },

    insight: `
<p>
David makes a <em>double request</em> to the Lord: "Lead me in Your rightousness" and "Make straight before me Your way".
These request compliment each other because David is asking the Lord to guide him and to clear his path of obstacles.
</p>
<hr>
<div class="tooltip">
<strong>Lead me</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl"> נְחֵנִי </span> 
<span class="transliteration"> (N'cheini) </span>
<br> Root: <span class="hebrew-text" dir="rtl">נָחָה </span> 
 <span class="transliteration"> (nachah)</span> — to lead, guide, conduct (like a shepherd leading sheep)
</span>		
<p class="usage-note"> Imperative = urgent request/command
<br> Picture: shepherd guiding sheep along the right path
<hr>
<p><small>
Usage elsewhere: Exodus 15:13, Psalm 23:2-3, Psalm 31:3, Psalm 61:2, Psalm 139:24, Psalm 143:10
</p></small>
</div>				
</span> 
</span> , O LORD, 

<div class="tooltip">
<strong>in your righteousness</strong>
<span class="tooltiptext">	
<span class="hebrew-row">
<span class="hebrew-text" dir="rtl"> בְצִדְקָתֶךָ </span> 
<span class="transliteration"> (B'tzidqatekha) </span>
<br>Root: <span class="hebrew-text" dir="rtl"> צְדָקָה </span> 
<span class="transliteration"> (Tzedaqah)</span> —  righteousness, justice, what is right
</span>		
<p class="usage-note"> This word has layers of meaning. 
<ul>
<li> Gods righteous charecter: moral perfection, justice, standards of right and wrongdoing
<li> Right paths/right way: path of moral righteousness, way of justice, walking in accordance to God's standards
<li> Vindication/salvation: God acting righteously on behalf of His people, saving righteousness, delivering righteousness from the Wicked
</ul>
<hr>
<p><small>
Parallels: Psalm 23:3, Psalm 143:11
</p></small>
</div>				
</span> 
</span>

<p> 
David is using <em>shepherd language</em>: shepherds guide, protect, direct, and lead sheep.
Also he speaks to the Lord as though the Lord is his shephard while he is a sheep.
</p>
<img src="pics/good shepherd.png" alt="good shepherd" width="auto" height="450" />
<hr>

<span class="tooltip">
    <strong>because of my enemies</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">לְמַעַן שׁוֹרְרָי</span> 
            <span class="transliteration">(L'ma'an Shor'rai)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">לְמַעַן</span> — (l'ma'an): because of, for the sake of, on account of<br>
            <span dir="rtl">שׁוֹרְרָי</span> — (shor'rai): my enemies, those who watch me hostilely<br>
            <span dir="rtl">שָׁרַר</span> — (sharar): [Root] to watch, to lie in wait, to be hostile<br>
        </span>
        <p class="usage-note">Specifically refers to enemies who are "watchers," lurking or lying in wait to catch one in a mistake or trap.
        <span class="tt-divider"></span>
        <small class="references">
            Parallel Occurrences: Psalm 5:8, Psalm 27:11, Psalm 54:5, Psalm 56:2, Psalm 59:10
        </small>
    </span>
</span>

<p>
Not just general enemies, but specifically the enemies who are watching David closely and spying on him while waiting for him to make a mistake.
These enemies are planning to act in hosility once they see a mistake hoping to catch David in the wrong so that they may accuse and bring charges towards him, potentially even killing him.
</p>
<p>
David mentions his enemies here because his enemies are watching him. David request that the Lord guide him on the right path because he cannot afford to make any mistakes while being watched. 
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
</p>
<hr>
<span class="tooltip">
    <strong>make straight</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַיְשַׁר</span> 
            <span class="transliteration">(Hayeshar)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> יָשַׁר </span> — (yashar): [Root] to be straight, level, right, upright<br>
        </span>
        <p class="usage-note"> Hiphil form (causative): "Cause to be straight / make straight / make level"
        <span class="tt-divider"></span>
        <small class="references">
            Parallel Occurrences: Proverbs 3:5-6, Proverbs 4:11-12, Isaiah 40:3-4
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>before me</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> לְפָנַי </span> 
            <span class="transliteration">(L'fanai)</span>
        </span>
        <p class="usage-note"> Literally: "In front of me / before my face"
        <span class="tt-divider"></span>
        <small class="references">
            Parallel Occurrences: ...
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>your way</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">דַּרְכֶּךָ </span> 
            <span class="transliteration">(Dark'kha)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> ידֶּרֶךְ </span> — (Derekh): [Root] way, path, road, journey<br>
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 55:8-9, Psalm 25:4, Psalm 86:11, Proverbs 14:12
        </small>
    </span>
</span>

<p>
Like a road or path. A crooked path can be confusing, difficult, dangerous, or unclear. 
While a straight path is clear, easy to follow, obvious, and safe. 
</p>
<p>
When at a crossroad of pathways it can become unclear which way is right. 
Moral decisions can be confusing to the point where a person can end up in situations where the right choice isn't obvious. 
Temptations that look appealing might lead to false paths that seem right. 
Obstacles like scheming enemies make it crucial to make every step be in the right direction. 
</p>
<p>
David is asking God to <em>straighten the path</em> and make clear which way to go by <em>removing obstacles</em> that confuse the way.
</p>
<p>
David uses the words "before me" as a request to have a path layed out before him.
He asked this so that seeing the Lords way is clear before his eyes.
David does not request his own way, the worlds way, his enemies way, or what seems right, but instead request <em>the Lords way</em>.
</p>
<p>
<em>The Lords way</em> is the path God wants us to walk and the Lords will is what God has ordained. The Lord commands obedience to His word.
God's plan is His purposes for our lives.
</p>
<p>
God's way is not human's way. Human judgment is unreliable - we need GOD's way.
</p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
<hr>
<p>
This prayer was a pattern for David.
<br><small>Biblical Parallels: Psalm 23:3, Psalm 27:11, Psalm 143:8-10, Proverbs 3:5-6,</small>
</p>
<p>
When applying this Psalter to New Testament text there is a parallel to what Apostle Paul speaks about being led by the Spirit and walking in righteousness. 
In the book of Romans Paul talks about the Christian life being led by God through the Spirit.
<br><small> John 16:13, Galatians 5:16 & 18, Romans 8:14, James 1:5 </small>
</p>
<p>
The prayer begins in verse 7; David is someone who is able to enter the Lords house by God's chesed.
In verse 8 David needs to be led in righteousness by the Lords way. Upcoming in verses 9-10 David needs his request answered
 because his enemies are dangerous and wicked therefore David petitions the Lord to act against them.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN & AMEN</em> ]
  </span> 
</p>
`
   },
	{ label: "Psalm 5:9",
    title: "The anatomy of evil speech",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:9</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`For there is no truth in their mouth;<br>their inmost self is destruction;<br>their throat is an open grave;<br>they flatter with their tongue.<br><small>(ESV)</small>`],
      KJV: [`For there is no faithfulness in their mouth;<br>their inward part is very wickedness;<br>their throat is an open sepulchre;<br>they flatter with their tongue.<br><small>(KJV)</small>`],
      NASB: [`There is nothing reliable in what they say;<br>Their inward part is destruction itself.<br>Their throat is an open grave;<br>They flatter with their tongue.<br><small>(NASB)</small>`],
      NIV: [`Not a word from their mouth can be trusted;<br>their heart is filled with malice.<br>Their throat is an open grave;<br>with their tongues they tell lies.<br><small>(NIV)</small>`]
    },

    insight: `
<p>
David disects his enemies' way of communication in anotomical parts. Their mouth and tongue are an output of lies and flattery. 
While their inward part/true nature and throat contain destruction and death. 
</p>
<hr>
For their is 
<span class="tooltip">
    <strong>no truth</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">דאֵין נְכוֹנָה </span> 
            <span class="transliteration">(Ein N'khonah)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> נְכוֹנָה </span> — (N'khonah) from root <span dir="rtl"> כּוּן </span> (kun):  to be firm, established, fixed, reliable
			<br> The causative form = to establish/direct firmly
			<br>This word means MORE than just "truth". In different contexts it means:
			<ul>
			<li> Truth (what is reliable/trustworthy)
			<li> Faithfulness (what is steadfast)
			<li> Sincerity (what is genuine)
			<li> Reliability (what can be depended on)
			<li> What is established/firm (opposite of shaky/uncertain)
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 51:6, Psalm 78:37
        </small>
    </span>
</span>
in their mouth;
<p>
There is not any reliability/trustworthiness/sincerity in what they say.
Instead what they speak are only empty words.
</p>
their
<span class="tooltip">
    <strong>inward self/part</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">קִרְבָּם הַוּוֹת </span> 
            <span class="transliteration">(Qirbam Havvot)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> קֶרֶב </span> — (Qerev) = midst, inward part, inner being, heart
			<br> What's being described is not just their words (surface), but their heart/core (what's inside). 
			<br> Their true nature (who they really are) and inner motivations (what drives them).
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 51:6, Psalm 78:37
        </small>
    </span>
</span>
is 
<span class="tooltip">
    <strong>destruction;</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַוּוֹת </span> 
            <span class="transliteration">(Havvot)</span>: destructions, disasters, calamities, ruin (plural)
        </span>
        <span class="definition-list">
            <span dir="rtl"> הַוָּה </span> — (havvah) = [Root] destruction, ruin, disaster, calamity
		<br> This is strong language.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 38:12, Psalm 52:2, Proverbs 17:4, Micah 7:3
        </small>
    </span>
</span>
<p>
Davids enemies are filled at the core with malicious intent, destructive desires, harmful purposes, ruinous schemes and calamitious plans. 
His enemies are not just occasionally thinking bad thoughts or sometimes having wrong motives. His enemies at their very essence are destructive. 
Rotten from the inside out. 
</p>
<p>
Jesus teaches about the connection between a inward part and what comes out of a mouth in Matthew 12:34-35 and 15:18-19.
</p> 
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span> 
</p>
<hr>
<span class="tooltip">
    <strong>their throat is an open grave;</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">קֶבֶר־פָּתוּחַ גְּרוֹנָם </span> 
            <span class="transliteration">(Qever-Patuach G'ronam)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> קֶבֶר </span> — (Qever) = grave, tomb, sepulcher
			<br> place of death, containing corpses, associated with decay, corruption, stench
			<span dir="rtl">פָּתוּחַ </span> — (Patuach) = open, opened
			<br> not closed/sealed, exposed, accessible
			<span dir="rtl">פגָּרוֹן </span> — (Garon) = throat
			<br> not mouth (פֶּה - peh), but throat which is deeper because it is the passage from mouth to stomach.
			<br> Where things go down. 
		</span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: ...
        </small>
    </span>
</span>
<p>
This is a vivid and shocking metaphor, which has multiple layers and all are intended. Their speech brings death like an empty grave calls for the dead.
Death is inside the speakers throat like a grave carries a corpse.
Their words are corrupt/putrid like the stench of an open grave.  
</p>
<p>
The grave/sheol is often depicted in scripture as devouring, insatiable and comparisons are made with throat/greed which is also insatiable. 
<br><small> Proverbs 30:12-16, Proverbs 1:12, Isaiah 5:14, Habakkuk 2:5 </small>
</p>
<p>
In ancient Israel open graves where viewed as ritually unclean and contact with it meant defilement. 
<br><small> Numbers 19:16 </small>
</p>
<p>
David is saying that his enemies throat is like walking death and what comes from them is defiling. That they spead corruption wherever they speak because they are spiritually putrid.
</p>
<p>
Paul quotes David in Romans 3:13 in his catalog of human sinfulness to demonstrate that sinfulness is universal, deadly, and reveals the corrupt nature of a human heart. 
<br><small> Context (Romans 3:10-18): Paul strings together multiple OT quotes to prove "all have sinned"
</small>
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>  
<hr>
<span class="tooltip">
    <strong>they flatter with their tongue;</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> לְשׁוֹנָם יַחֲלִיקוּן </span> 
            <span class="transliteration">(L'shonam Yachaliqu̇n)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> חָלַק </span> — (Chalaq) = to be smooth, slippery; to flatter with smooth words
			<br> Hiphil form: "They make smooth" = they use smooth/flattering words
		</span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Proverbs 26:28, Proverbs 28:23, Proverbs 29:5, Psalm 12:2-3, Daniel 11:32
        </small>
    </span>
</span>
<p>
As a method of manipulation Davids enemies give insincere compliments by using slippery words and smooth talk. 
These enemies make false/fake friendships only to betray the person later. 
His enemies are conceiling themselves behind appealing speech and use flattery as a tool of seduction/deception.
</p>
<p>
<small> Parallel occurences: Proverbs 26:28, Proverbs 28:23, Proverbs 29:5, Psalm 12:2-3, Daniel 11:32, 2 Samuel 15:2-6 </small>
</p>
<p>
The ultimate use of flattery while concealing deadly intent is in Matthew 26:49 when Judas Iscariot respectfully greeted Jesus saying "Greetings, Rabbi!" and kissed Him as a sign of affection/loyalty. 
All while simultaneously betraying Jesus by handing Him over to be arrested and condemed to death. 
</p>
<p>
Flattery is a form of lying and dangerous because is deceives by concealing true intent to take advantage over someone. Only to then betray that persons trust after their defense is disarmed.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>  
<hr>
<p>
David's case, as brought to the Lord in vv.4-6: God hates and destroys the wicked (liars, deceivers). V.7 But David can approach God (by chesed). V.8 David requests that the Lord lead him in righteousness because of his enemies.
V.9 Now his enemies have a deceiving/manipulating tongue in their mouth that betrays and destroys through the deadly speech they produce. Their tongue reveals the source of destruction.
It comes from their throat, which contains a devouring evil.
</p>
<p>
<small> Parallel occurences: Jerimiah 9:3-8, Psalm 12:2-4, Psalm 55:21, Psalm 57:4, Psalm 64:3-4, Proverbs 5:3-4, Romans 3:10-18, James 3:5-8 </small>
</p>
<p>
Coming in Verse 10 David makes the petition for the Lord to judge his enemies. 
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN & AMEN</em> ]
  </span>
</p>
`

    },
{   label: "Psalm 5:10",
    title: "David's Imprecatory Prayer",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:10</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`Make them bear their guilt, O God;<br>let them fall by their own counsels;<br>because of the abundance of their transgressions cast them out,<br>for they have rebelled against you.<br><small>(ESV)</small>`],
      KJV: [`Destroy thou them, O God;<br>let them fall by their own counsels;<br>cast them out in the multitude of their transgressions;<br>for they have rebelled against thee.<br><small>(KJV)</small>`],
      NASB: [`Hold them guilty, O God;<br>By their own devices let them fall!<br>In the multitude of their transgressions thrust them out,<br>For they are rebellious against You.<br><small>(NASB)</small>`],
      NIV: [`Declare them guilty, O God!<br>Let their intrigues be their downfall.<br>Banish them for their many sins,<br>for they have rebelled against you.<br><small>(NIV)</small>`]
    },

    insight: `
<p>
David makes three request from the Lord and gives one reason for the Lord to fullfill them. 
<ol>
<li> Declare them guilty, O God
<li> Let them fall by their own counsels 
<li> Cast them out because of the abundance of their transgressions
</ol>
<p>
Because of one reason; they have rebelled against You (God).
</p>
<p> This is an imprecatory prayer which means to invoke evil upon a person, or to curse someone. 
Imprecatory prayers in the Psalms are prayers asking God to judge/curse enemies, petitions for divine retribution,
and appeals for God's justice against the wicked.
</p>
<p>
<small> Parallel occurences: Psalm 35, 55, 58, 59, 69, 79, 109, 137, 139, 140 </small>
</p>
<p>
These types of prayers exist in Scripture because David appeals to God to judge rather than taking vengeance himself — he is submitting to the Lord's divine justice. 
His zeal for God's glory is evident in his phrasing: "they have rebelled against <em>You</em>," not against <em>me</em>. His enemies are the Lord's enemies, and so he appeals to the Lord to judge on the Lord's behalf, not his own. God's righteousness demands judgment by the very nature of who He is. David prays with honest emotion, and these imprecatory prayers also carry messianic weight, pointing to Christ Jesus — the ultimate judge of evil and wickedness.
</p>  
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p> 
<hr>

<span class="tooltip">
    <strong>Make them bear their guilt/Declare them guilty,</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">הַאֲשִׁימֵם</span> 
            <span class="transliteration">(Ha'ashimem)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> אָשַׁם </span> — (asham) Root:  to be guilty, to bear guilt, to incur guilt, to be held accountable 
			<br> The causative form: "cause to be guilty" = declare guilty, pronounce guilty, condemn
			<br> This is judicial language.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 2 Samuel 14:13, Hosea 5:15, Ezekiel 22:4, Psalm 34:21-22
        </small>
    </span>
</span>
<strong> O God; </strong>
<p>
David is requesting that God execute justice and pronounce the verdict that they are <em>guilty</em>.
</p>
<strong> let them </strong>
<span class="tooltip">
    <strong>fall by their own counsels;</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יִפְּלוּ מִמֹּעֲצוֹתֵיהֶם</span> 
            <span class="transliteration">(Yiplu Mimo'atzoteihem)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> נָפַל </span> — (Naphal) to fall, drop, collapse, be overthrown 
			<br> <span dir="rtl"> מוֹעֵצָה </span> — (Mo'etzah) counsel, plan, scheme, purpose, advice
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm  7:15-16, Psalm 9:15-16, Psalm 35:7-8, Psalm 37:14-15, Psalm 57:6, Proverbs 26:27, Proverbs 28:10, Esther 7:10  
        </small>
    </span>
</span>
<p> 
As a poetic justice David is requesting that his enemies own plans backfire and destroy them. 
</p>
<p>
God's justice often works through natural consequences of sin.
<br> <small>Reaping what you sow (Galatians 6:7)</small>
</p>
<p>
This type of justice demonstrates God's wisdom and the self-destructive nature of evil.
</p>
<strong> because of the </strong>
<span class="tooltip">
    <strong>abundance of their transgressions...</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> בְּרֹב פִּשְׁעֵיהֶם </span> 
            <span class="transliteration">(B'rov Pish'eihem)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> רֹב </span> — (Rov) abundance, multitude, greatness
			<br> <span dir="rtl"> פֶּשַׁע </span> — (Pesha) transgression, rebellion, revolt
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Isaiah 53:5, Isaiah 59:12-13, Ezekiel 18:31, Amos 5:12  
        </small>
    </span>
</span>
<p>
There is ironic contrast with this line and the line in verse 7: "In the abundance in Your chesed I will enter Your house"
<br> In the abundance of chesed David may enter the Lords house. In the abuncance of transgressions, Davids enemies 
may be cast out. This is a parallel structure with opposite content. 
</p>
<p>
פֶּשַׁע (Pesha) - "Transgression" is a strong word for sin and means a willfull and intentional defiance against God. 
Trangression is serious enough to require Christ's death. <sub> Isaiah 53:5 </sub>
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p> 
<hr>
<span class="tooltip">
    <strong>...cast them out</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> הַדִּיחֵמוֹ </span> 
            <span class="transliteration">(Hadichemo)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> נָדַח </span> — (nadach) to drive out, thrust out, banish, cast away
			<br> Hiphil form (causative): "cause to be driven out / thrust out forcefully"
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Deuteronomy 30:1, Jeremiah 8:3, Jeremiah 23:2-3
        </small>
    </span>
</span>
<p>
David is asking that his enemies be removed from:
<ul>
<li> God's presence as a spiritual banishment <small>Ref: V. 4 & 5</small>
<li> Jerusalem/Israel as a physical exile
<li> Life and to be cast into the grave
<li> Positions of power and influence
</ul>
</p>
<span class="tooltip">
    <strong>for they have rebelled against you.</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> כִּי־מָרוּ בָךְ  </span> 
            <span class="transliteration">(Ki-Maru Bakh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> מָרָה </span> — (Marah)  to rebel, to be disobedient, to be contentious, to be bitter
			<br> Marah implies willfull disobedience against authority, defiance against commands, contentious attitude, bitter opposition
			<br> Marah often used for Israel's rebellion against God
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Numbers 20:24, Deuteronomy 1:26, 43, Deuteronomy 9:7, Psalm (78:8, 17, 40, 56), Isaiah 1:20, Lamentations 1:18, 20 
        </small>
    </span>
</span>
<p>
Although David's enemies persecute him, he points to a more critical problem: his enemies have rebelled against God himself.
</p>
<p>
Since God has anointed David as king of Israel, these enemies oppose the will of God — an offense not merely to David but to God.
</p>
<p>
David appeals to God's honor rather than his own, aligning himself with God's purpose — framing the conflict not as a personal dispute but as a matter of cosmic justice.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p>
<em> Imprecatory Prayer Fulfilled </em>
</p>
<p>
In 2 Samuel 15:31, God answered David's imprecatory prayer: Ahithophel's counsel was rejected (2 Samuel 17:14), and he hanged himself (2 Samuel 17:23). He fell by his own counsel — a striking fulfillment of imprecatory prayer.
</p>
<p>
<em> New Testament Balance </em>
</p>
<p>
In Romans 12:19, Christians are called not to take personal revenge, but instead to leave judgement to God and trust that the Lord will execute justice.
</p>
<p>
In Matthew 5:44, Jesus teaches His disciples to pray for those who persecute them. 
</p>
<p>
In Ezekiel 18:23, it is written that God takes no pleasure in the death of the wicked — rather, He desires repentance.
</p>
<p>
<em> What This Teaches </em>
</p>
<p>
Both of the following are legitimate petitions before God:
</p>
<ul>
    <li>Praying for an enemy's repentance</li>
    <li>Praying for God to judge them</li>
</ul>
<p>
<em> The Lord's Prayer Imprecatory Petition</em>
</p>
<p>
The Lord's Prayer contains imprecatory language: <em>"Thy kingdom come, thy will be done on earth as it is in heaven"</em> petitions for God's enemies and evil to be defeated and for His righteous reign to be established. The final judgement of evil — of Satan, demons, and unbelievers — is the fullfillment of this prayer.
</p>
<p><small>Biblical parallels of imprecatory language in prayer: Psalm 3:7, Psalm 35:1–8, Psalm 109:6–15</small></p>
<p>
David has made his petition for the Lord's judgement. In the next verse, David petitions and anticipates a blessing for the righteous — in contrast to the wicked whom he has prayed God would judge and cast out.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN & AMEN</em> ]
  </span>
</p> 
`
},
{   label: "Psalm 5:11",
    title: "From Judgement to Joy",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:11</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`But let all who take refuge in you rejoice;<br>let them ever sing for joy,<br>and spread your protection over them,<br>that those who love your name may exult in you.<br><small>(ESV)</small>`],
      KJV: [`But let all those that put their trust in thee rejoice:<br>let them ever shout for joy, because thou defendest them:<br>let them also that love thy name be joyful in thee.<br><small>(KJV)</small>`],
      NASB: [`But let all who take refuge in You be glad,<br>Let them ever sing for joy;<br>And may You shelter them,<br>That those who love Your name may exult in You.<br><small>(NASB)</small>`],
      NIV: [`But let all who take refuge in you be glad;<br>let them ever sing for joy.<br>Spread your protection over them,<br>that those who love your name may rejoice in you.<br><small>(NIV)</small>`]
    },

    insight: `
<p>
Davids prayer went from petitioning the Lord to judge the wicked in verse 10, to now blessing the righteous. 
He prays that the destiny of the righteous is of rejoicing, singing for joy forever, being protected by God, and to be exulted in the Lord.
</p>
<p>
David uses three different words for joy/gladness:
</p>
<ul>
<li> שָׂמַח (samach) = rejoice, be glad
<li> רָנַן (ranan) = sing joyfully, shout for joy
<li> עָלַץ (alatz) = exult, triumph
</ul>
<p>
In doing this he is pilling up joy vocabulary to show an abundance and overflowing gladness by the blessed righteous people.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<strong> But let </strong>
<span class="tooltip">
    <strong>all who take refuge in you</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> כָל־חוֹסֵי בָךְ </span> 
            <span class="transliteration">(Kol-Chosei Bakh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> חָסָה </span> — (chasah) [Root]  to take refuge, seek shelter, trust, flee for protection
			<br> A Key word in the Psalms appearing 37 times!
			<br> As an image: like running to a fortress when enemies attack or seeking shelter from a storm
			<br> This is an active action like running to God
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 2:12, Psalm 7:1, Psalm 11:1, Psalm 16:1, Psalm 17:7, Psalm 18: (2, 30), Psalm 25:20, Psalm 31: (1, 19), Psalm 34: (8, 22), Psalm 36:7, Psalm 37:40, Psalm 57:1, Psalm 62:8, Psalm 64:10, Psalm 91: (2, 4, 9), Psalm 118: 8-9, Psalm 141:8, Psalm 144:2      
        </small>
    </span>
</span>
<span class="tooltip">
    <strong>rejoice;</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> יִשְׂמְחוּ </span> 
            <span class="transliteration">(Yism'chu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> שָׂמַח </span> — (samach) [Root]  to rejoice, be glad, be joyful, be merry
			<br> general foundation of joy
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 32:11, Psalm 97:12, Philippians 4:4       
        </small>
    </span>
</span>
<p>
All who actively flee to God for safety and protection, trusting the Lord. Like David who fees from his enemies praying for the Lord to guide him.
David petitions for all these people to be full of joy.  
</p>
<strong> let them </strong>
<span class="tooltip">
    <strong> ever/forever </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> לְעוֹלָם </span> 
            <span class="transliteration">(L'olam)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> עוֹלָם </span> — (Olam) forever, eternity, perpetuity, always
			</span>
    </span>
</span>
<span class="tooltip">
    <strong> sing for joy, </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> יְרַנֵּנוּ </span> 
            <span class="transliteration">(Y'rannenu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> רָנַן </span> — (ranan) to cry out, shout for joy, sing joyfully, give a ringing cry
			<br> Louder and more exuberant than שָׂמַח (samach). An audible celebration.
			<span class="tt-divider"></span>
			<small class="references">
            Biblical Usage- Psalm 33:11, 33:1, 35:27, 51:14, 81:1, 84:2, 92:4, 98:4, 132:(9,16), 145:7       
        </small>
			</span>
    </span>
</span>
<p>
A petition for all who take refuge to eternally experience joy to the point of singing and celebration. The type of joy that cannot be contained and must be expressed. 
This petition is for a public glorification of God and communally expressed in song.
</p>
<strong> and </strong>
<span class="tooltip">
    <strong> spread your protection over them, </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> וְתָסֵךְ עָלֵימוֹ </span> 
            <span class="transliteration">(V'tasekh Alemo)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> סָכַךְ </span> — (sakhakh) to cover, screen, shelter, protect
			<br> As imagery a roof protecting from the sun/rain.
			<span class="tt-divider"></span>
			<small class="references">
            Biblical Usage: Psalm 94:4, 104:7, Exodus 40:3       
        </small>
			</span>
    </span>
</span>
<p>
David is asking God to spread His protection like a bird protecting her chicks covering them with her wings. 
This is the opposite fate of the wicked who are petitioned to be expelled. The righteous are being petitioned to be protected. 
</p>
<strong> that </strong> 
<span class="tooltip">
    <strong> those who love your name </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> יַעְלְצוּ </span> 
            <span class="transliteration">(Ya'letzu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> אֹהֲבֵי שְׁמֶךָ </span> — (Ohavei Shem'kha) 
			<br> <span dir="rtl"> אָהַב </span> — (Ahav) to love
			<br> <span dir="rtl"> שֵׁם </span> — (Shem) name
			<span class="tt-divider"></span>
			<small class="references">
            Biblical Usage: Psalm 69:36, 119:132, Isaiah 56:6, Malachi 3:16       
        </small>
			</span>
    </span>
</span>
<p>
<em>"Your name"</em> in hebrew thought is more than a label and means God's revealed charecter, essence, reputation, attributes, nature. 
To <em>"love God's name"</em> means to love God for what is revealed about Himself and His attributes (holiness, justice, mercy, etc.), and reputation/glory.
</p>
<p>
There is a parallel description in
<span class="tooltip">
    <strong>v.11a</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">חוֹסֵי בָךְ</span>
            <span class="transliteration">(chosei bakh)</span>
        </span>
        <span class="definition-list">
            "All who take refuge in You"
        </span>
    </span>
</span>
and
<span class="tooltip">
    <strong>v.11b</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אֹהֲבֵי שְׁמֶךָ</span>
            <span class="transliteration">(ohavei shem'kha)</span>
        </span>
        <span class="definition-list">
            "Those who love Your name"
        </span>
    </span>
</span>
descibing the same people from two different angles. The action is the people take refuge in God by trusting/depending on Him.
The affection is that they love God by devoting/delighting in His name. 
</p>
<p>
The righteous are charecterized by who trust (taking refuge) and love (loving His name). Both are necessary to be charecterized by David as righteous.
Rather than just an intellectual belief it is a relational trust and affectionate love.
</p>
<strong> may </strong>
<span class="tooltip">
    <strong> exult </strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl"> יַעְלְצוּ </span> 
            <span class="transliteration">(Ya'letzu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl"> עָלַץ </span> — (alatz) to exult, rejoice, triumph
			<br> Joy over victory/deliverance
			<span class="tt-divider"></span>
			<small class="references">
            Biblical Usage: Psalm 9:2, 60:8, 68:3-4, 89:16, 96:12, Proverbs 11:10       
        </small>
			</span>
    </span>
</span>
<strong> in you. </strong>
<p>
Third word for joy in this verse carries a sense of triumphant joy by the means of victory/deliverance.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p>
Verse 11 presents a three-part progression of joy, building in intensity from inner gladness to outward expression to triumphant exultation:
<span class="tooltip">
    <em>rejoice</em>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">שָׂמַח</span>
            <span class="transliteration">(samach)</span>
        </span>
        <span class="definition-list">
            General gladness, inner joy, foundational happiness
        </span>
    </span>
</span>
→
<span class="tooltip">
    <em>sing for joy</em>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רָנַן</span>
            <span class="transliteration">(ranan)</span>
        </span>
        <span class="definition-list">
            Vocal expression · Audible celebration · Corporate worship
        </span>
    </span>
</span>
→
<span class="tooltip">
    <em>exult</em>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">עָלַץ</span>
            <span class="transliteration">(alatz)</span>
        </span>
        <span class="definition-list">
            Triumphant joy · Victory celebration · Exuberant gladness
        </span>
    </span>
</span>
</p>
<p>
This prayer is in complete contrast to Davids imprecatory prayer for<em> the wicked </em> in verse 10:
<span class="tooltip">
    <em>prayer for the wicked</em>
    <span class="tooltiptext">
        <span class="definition-list">
            Verdict: Declared guilty<br>
            Fate: Fall by own schemes<br>
            Reason: Abundance of transgressions<br>
            Action: Cast out<br>
            Root cause: Rebelled against God
        </span>
    </span>
</span>
|
<span class="tooltip">
    <em>prayer for the righteous</em>
    <span class="tooltiptext">
        <span class="definition-list">
            Action: Take refuge in God / Love His name<br>
            Result #1: Rejoice forever<br>
            Result #2: Sing for joy continually<br>
            Result #3: Protected/covered by God<br>
            Result #4: Exult in God
        </span>
    </span>
</span>
</p>
<p>
The wicked follow a path of rebellion leading to judgment and destruction, while the righteous who trust and love God are led to protection and joy.
</p>
<p>
<small> Biblical Parallels: Psalm 32:10-11, 97:10-12, 64:9-10, 58:10-11 </small>
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p>
Davids prayer for God to bless the righteous is fulfilled in the New Testament. 
The believers/redeemed take refuge in God through Christ and are protected and rejoice with inexpressible joy. <sub> 1 Peter (1:3-6, 8), Romans 5:11, Philippians 4:4 </sub> 
</p>
<p>
This verse establishes a theological foundation: the eternal destiny of the righteous overflows with blessing — <em>joy</em> flowing from a personal relationship with God, divine protection for those who take refuge in Him, and worship arising naturally from trust. Together these mark a living relationship with God, not mere obedience.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN & AMEN</em> ]
  </span>
</p>
`
},
{   label: "Psalm 5:12",
    title: "Crowned with Favor",
    image: "lyre.png",
    genre: "Individual Lament",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">5:12</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`For you bless the righteous, O LORD;<br>you cover him with favor as with a shield.<br><small>(ESV)</small>`],
      KJV: [`For thou, LORD, wilt bless the righteous;<br>with favour wilt thou compass him as with a shield.<br><small>(KJV)</small>`],
      NASB: [`For it is You who blesses the righteous man, O LORD,<br>You surround him with favor as with a shield.<br><small>(NASB)</small>`],
      NIV: [`Surely, LORD, you bless the righteous;<br>you surround them with your favor as with a shield.<br><small>(NIV)</small>`],
      MT: [`<span class="hebrew-text" dir="rtl">כִּי־אַתָּה יְהוָה תְּבָרֵךְ צַדִּיק כַּצִּנָּה רָצוֹן תַּעְטְרֶנּוּ</span><br><small>(MT &#8212; Masoretic Text)</small>`]
    },

    insight: `
<details class="study-section">
<summary>Word Analysis</summary>
<br>
<span class="tooltip">
    <strong>For</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כִּי</span>
            <span class="transliteration">(ki)</span>
        </span>
        <span class="definition-list">
            for, because, since — causal conjunction
            <hr>
			Closes the logical arc of the psalm: all of Psalm 5's prayer rests on this foundation.
        </span>
    </span>
</span>

<span class="tooltip">
    <strong>you</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">אַתָּה</span>
            <span class="transliteration">(attah)</span>
        </span>
        <span class="definition-list">
            You — emphatic independent pronoun
            <hr>
			Fronted for emphasis in Hebrew word order. The stress is on the divine actor, not the human recipient.
        </span>
    </span>
</span>

<span class="tooltip">
    <strong>LORD</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">יְהוָה</span>
            <span class="transliteration">(YHWH)</span>
        </span>
        <span class="definition-list">
            The covenant name of God — I AM / He Who Is
            <hr>
			David addresses his confidence specifically to the covenant God who made promises, not a generic deity.
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Exodus 3:14, Exodus 6:2-3, Isaiah 42:8
        </small>
    </span>
</span>

<span class="tooltip">
    <strong>bless</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תְּבָרֵךְ</span>
            <span class="transliteration">(t'varekh)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">בָּרַךְ</span> — (barak) to bless, bestow favor
            <hr>
			Piel imperfect — intensive stem + ongoing/habitual action: God continuously and actively blesses
            <br>Piel indicates God's blessing is not passive or incidental — it is deliberate, intensive, directed
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 12:2-3, Numbers 6:24, Deuteronomy 28:3-6, Psalm 67:1, Psalm 128:5
        </small>
    </span>
</span>

<p>
God is the one who acts: the LORD <span class="tooltip">blesses<span class="tooltiptext">God's blessing is not a wish or a sentiment — it is an active, effectual divine act. When God blesses, something happens. His word creates what it declares (Isaiah 55:11).<br><br>To be blessed by God means His face is turned toward you in favor rather than judgment (Numbers 6:24–26), He is actively working all circumstances for your good (Romans 8:28), and His sustaining power is personally directed at you. You lack nothing essential for life with Him.<br><br>God's blessing is distinct from feeling blessed, from circumstances going well, or from human approval. It is God's own active disposition of grace directed at the one He has chosen — prior to and independent of their merit.<br><br>The Aaronic blessing is the OT pattern: face, keeping, grace, peace — specific, concrete acts of divine attention. David is declaring that this is exactly what God does for the tzaddik.</span></span> the righteous as an active personal covenantal promise.
</p>

<p>
<span id="cite-1" class="cite-anchor">David uses the same word (<em>Barak/Bless</em>) used by God in His covenant with Abraham.<sup class="ref"><a href="#ref-1">[1]</a></sup></span>
God's blessing of the righteous is not a new development; it is the fulfillment of a covenantal promise woven through all of Scripture.
</p>
<strong> the </strong>
<span class="tooltip">
    <strong>righteous</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">צַדִּיק</span>
            <span class="transliteration">(tzaddik)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">צָדַק</span> — (tzadak) righteous, just, one in right standing before God
            <hr>
			Singular collective — referring to the class of people who are faithful to God by covenant
            <br>NOT sinlessness: David himself sinned greatly (Psalm 51) yet is called righteous
            <br>Righteousness = right relationship with God through faith in His covenant promises
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Genesis 15:6, Psalm 1:6, Psalm 37:16-17, Proverbs 10:3, Habakkuk 2:4
        </small>
    </span>
</span>

<p>The <em>tzaddik</em>, the righteous, are not morally perfect or without sin —
<span class="tooltip">works-based righteousness<span class="tooltiptext">The belief that one earns God's favor through moral effort or religious performance. Common attempts: keeping the Ten Commandments perfectly, accumulating good deeds to outweigh bad ones, ritual observance (fasting, almsgiving, pilgrimage), striving for moral self-improvement. Scripture rules this out — "by works of the law no human being will be justified" (Romans 3:20).</span></span>
<span id="cite-2" class="cite-anchor">condemns everyone, including David who committed adultery and murder.<sup class="ref"><a href="#ref-2">[2]</a></sup></span>
The righteous is the one in right standing with God by <span class="tooltip">faith<span class="tooltiptext">Faith (Hebrew: emunah אֱמוּנָה; Greek: pistis πίστις) — trust, reliance, and confidence in God. Not intellectual agreement alone, but clinging to God's promises and taking refuge in His mercy. It is the instrument by which righteousness is received, not earned — "Abraham believed God, and it was counted to him as righteousness" (Genesis 15:6). Faith is itself a gift, not a work (Ephesians 2:8-9).</span></span> alone — see <em>Fulfillment</em> below for how that faith relates to Christ.
</p>
<p>
  <span class="selah-marker">
     <em>SELAH</em>
  </span>
</p>
<hr>
<strong> like a </strong>
<span class="tooltip">
    <strong> shield</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">כַּצִּנָּה</span>
            <span class="transliteration">(katzinnah)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">צִנָּה</span> — (tzinnah) large body shield — covers the whole person
            <hr>
			Distinguished from <span dir="rtl">מָגֵן</span> (magen) — small round shield held in one hand
            <br>Tzinnah is the large shield a soldier (or shieldbearer) carries to protect the entire body
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: 1 Samuel 17:7 (Goliath's shield), 1 Kings 10:16-17, Psalm 35:2, Ezekiel 23:24
        </small>
    </span>
</span>

<p>
David chooses the Hebrew word <span dir="rtl">צִנָּה</span> (tzinnah) to describe the total, comprehensive protection. 
<span id="cite-3" class="cite-anchor">This shield covers a person from head to foot because it is a full body shield like the one Goliath had.<sup class="ref"><a href="#ref-3">[3]</a></sup></span>
David uses this word because God's favor leaves no part of the righteous exposed — it covers fully, from head to foot.
</p>
<hr>

<span class="tooltip">
    <strong>favor</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">רָצוֹן</span>
            <span class="transliteration">(ratzon)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">רָצָה</span> — (ratzah) favor, goodwill, delight, acceptance, pleasure
            <hr>
			God's active disposition of delight and acceptance toward the recipient
            <br>Used in the Aaronic blessing and Levitical worship — the priest prayed for God's ratzon
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Numbers 6:25-26, Psalm 19:14, Psalm 30:5, Psalm 51:18, Proverbs 8:35
        </small>
    </span>
</span>

<p>
Favor/ratzon is God's covenantal delight in His people.
David closes the psalm with a declaration: God's favor actively encircles the righteous as a shield — a confession of covenant truth.
</p>
<p>
The Aaronic blessing from Numbers 6:25-26 uses shine/face/gracious/peace — the same covenant vocabulary David uses in Psalm 5 when he speaks of God's favor encircling the righteous.
<span id="cite-4" class="cite-anchor">Both texts are drawing on the same covenantal idiom which is God's face turned toward His people as delight and protection.<sup class="ref"><a href="#ref-4">[4]</a></sup></span>
</p>
<hr>

<span class="tooltip">
    <strong>you crown/encircle him</strong>
    <span class="tooltiptext">
        <span class="hebrew-row">
            <span class="hebrew-text" dir="rtl">תַּעְטְרֶנּוּ</span>
            <span class="transliteration">(ta'terenu)</span>
        </span>
        <span class="definition-list">
            <span dir="rtl">עָטַר</span> — (atar) to crown, to encircle, to surround
            <hr>
			Piel (intensive) — active, thorough encircling
            <br>Used for crowning royalty AND for surrounding/encircling completely
            <br>The verb does double work: God crowns the righteous with favor AND encircles them with it
        </span>
        <span class="tt-divider"></span>
        <small class="references">
            Biblical Usage: Psalm 8:5, Psalm 65:11, Psalm 103:4, Song of Songs 3:11
        </small>
    </span>
</span>

<p>
The verb <em>atar</em> (encircle/crown) extends and completes the shield metaphor.
A shield blocks attacks from one direction. But God's favor <em>encircles</em> — 360° protection.
There is no angle from which the enemy can approach the righteous unguarded.
</p>
<p>
Simultaneously, <em>atar</em> means to crown. God's favor is not only defensive protection — it is royal dignity.
<span id="cite-5" class="cite-anchor">The righteous one is crowned with divine favor, not shame.<sup class="ref"><a href="#ref-5">[5]</a></sup></span>
</p>
<p>
The righteous one does not merely survive — he is crowned. <em>Atar</em> gives the final word: not a warrior barely holding his shield, but a king wearing his favor.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em> 
  </span>
</p>

</details>

<details class="study-section">
<summary>Insight</summary>

<p>
Psalm 5 closes with a <span class="tooltip">declaration of divine confidence<span class="tooltiptext">A recognized literary element in lament psalms where the psalmist pivots from complaint and petition to a bold, present-tense affirmation of trust in God's character and faithfulness. Distinct from a <em>vow of praise</em> (a future promise of thanks) and from the <em>certainty of hearing</em> (confidence God has heard). The declaration of confidence asserts God <em>is</em> trustworthy <em>now</em>, regardless of whether deliverance has arrived — grounding trust in who God is, not in changed circumstances. It typically serves as the hinge of a lament psalm, the theological turning point between the cry of distress and anticipated praise. (cf. Ps. 23:4; 31:14; 56:3–4)</span></span>
 — rather than David placing an uncertain hope in whether God will deliver him. Instead he rests on the settled theological fact that God blesses the righteous.
 </p>
 <p>
David has <em>prayed</em> <small>(verses 1–3)</small>, <em>argued</em> from God's holy character <small>(verses 4–6)</small>, <em>entered</em> God's presence through chesed <small>(v. 7)</small>,
<em>asked</em> for guidance <small>(verses 8–9)</small>, <em>petitioned</em> for judgment against the wicked <small>(v. 10)</small>, and <em>prayed</em> for the joy of the righteous <small>(v. 11)</small>.
</p>
<p>
Now he <em>gives the grounding reason</em> for everything. The reason is that God actively blesses and completely encircles the righteous with His favor.
</p>
<p>
The journey of Psalm 5 starts with David groaning in verse 1 and ends with him crowned with favor in verse 12. Although the crisis has not changed, his perspective has — through prayer.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Fulfillment</summary>

<p>
David calls the righteous "crowned with favor" and shielded on every side — but David's own life was not free from betrayal, war, and loss; no tzaddik, David included, ever received that comprehensive protection and unbroken honor in this life. The promise was written before anyone had fully received it.
</p>
<p><em>Christ as the Righteous/Tzaddik</em></p>
<p>
The tzaddikim of the Psalms were righteous before God by covenant standing — their sin was covered year by year through sacrifice, and they were held in right relationship with God by faith in His promises. <sup class="ref"><a href="#ref-2">[2]</a></sup>
Scripture bears this out again and again: Abraham "believed God, and it was counted to him as righteousness" <small>(Genesis 15:6)</small>; David himself confessed sin but trusted God's mercy <small>(Psalm 51:1-4)</small>; Habakkuk declared "the righteous shall live by his faith" <small>(Habakkuk 2:4)</small>. In Psalm 5 itself, the righteous takes refuge in God <small>(v. 11)</small> and enters through His chesed <small>(v. 7)</small> — not by earned merit.
</p>
<p>
A person cannot make themselves righteous; a person becomes righteous only through <span class="tooltip">what God does to the person<span class="tooltiptext">Regeneration — the Holy Spirit creates faith in a heart that could not produce it on its own. God gives a new heart (Ezekiel 36:26), not as a reward for seeking Him, but as the act that makes seeking possible. In the New Testament this comes through Word and Sacrament; in the Old Testament through the Word as revealed — promise, Torah, sacrifice, and direct divine encounter. Faith is always God's gift, never the person's achievement (Titus 3:5, Ephesians 2:8-9).</span></span>. David did not have the full Scripture or the New Testament sacraments the way modern Christians do, yet his faith was still granted by the Spirit through what God had revealed to him.
</p>
<p>
God gave David <span class="tooltip">the Tabernacle presence<span class="tooltiptext">God literally dwelt among Israel in the Tent of Meeting. For David, "dwelling in the house of the LORD" was a real encounter with the divine presence — not metaphor. The Tabernacle was the place where God met His people, where atonement was made, and where the Spirit could work through that nearness. (Exodus 25:8, Psalm 27:4)</span></span>, <span class="tooltip">the Levitical sacrificial system<span class="tooltiptext">The priestly sacrifices ordained by God were a means of atonement pointing forward to Christ. David didn't understand the full picture, but he trusted the God behind the rites — the one who provides a way to cover sin. The sacrifices were not merely ritual; they were God's promise in physical form that sin would be dealt with. (Leviticus 17:11, Hebrews 10:1)</span></span>, <span class="tooltip">the Abrahamic promise<span class="tooltiptext">God's covenant with Abraham — "he believed God, and it was counted to him as righteousness" (Genesis 15:6) — was already Scripture to David. David knew that standing before God came through faith in God's promise, not earned merit. This promise was the foundation of Israel's hope and David's own trust.</span></span>, <span class="tooltip">prophetic revelation<span class="tooltiptext">God spoke directly to David through the prophet Nathan and through the Davidic covenant (2 Samuel 7) — the promise that God would establish David's house and throne forever. This was the external Word delivered personally. David's faith was anchored to a specific promise God had made to him by name.</span></span>, and <span class="tooltip">meditation on the Torah<span class="tooltiptext">The books of Moses — the Law and the promises — were already written and available to David. Psalm 1 opens with the blessed man who meditates on Torah day and night. David's faith was formed and fed by what had already been revealed in writing. The Spirit worked through that written Word the same way He works through Scripture today. (Psalm 1:2, Deuteronomy 17:18-19)</span></span>. The Spirit has always worked through the external Word — the means were different in David's age, but the mechanism was the same. For modern Christians the fullness of these means is available through <span class="tooltip">Word<span class="tooltiptext">The Word of God — God's self-revelation through Scripture and preaching. It works in two movements: the Law, which convicts of sin and produces contrition; and the Gospel, which creates faith through the promise of forgiveness in Christ. The Word is not merely information — it is the active instrument the Holy Spirit uses to create and sustain faith. "Faith comes from hearing, and hearing through the word of Christ." (Romans 10:17)</span></span> and <span class="tooltip">Sacrament<span class="tooltiptext">A sacred act instituted by Christ that joins an earthly element with the Word of God to deliver forgiveness and create or strengthen faith. Lutheran theology recognizes two Sacraments: Baptism (water + Word, delivering forgiveness and the Holy Spirit — Titus 3:5, Acts 2:38) and the Lord's Supper (bread and wine with Christ's true body and blood, given for the forgiveness of sins — Matthew 26:26-28). The Sacraments are not symbols of faith already present — they are means through which the Spirit acts on the person.</span></span>.
</p>
<p>
<span id="cite-6" class="cite-anchor">But that covering was always provisional — the sacrifices pointed forward to a permanent removal of sin that they could not themselves accomplish.
<sup class="ref"><a href="#ref-6">[6]</a></sup></span>
</p>
<p>
Jesus is the fulfillment those sacrifices pointed to. <span id="cite-7" class="cite-anchor">He is specifically identified as "the Righteous One" (ho dikaios)<sup class="ref"><a href="#ref-7">[7]</a></sup></span> — not merely first among the tzaddikim, but categorically different:
<span id="cite-8" class="cite-anchor">He alone is without sin.<sup class="ref"><a href="#ref-8">[8]</a></sup></span>
The tzaddikim had their sin covered; Christ had no sin to cover.
<span id="cite-9" class="cite-anchor">Only the One who carries no sin-debt of His own can freely credit His righteousness to another — and that is exactly what God does for us in Christ.<sup class="ref"><a href="#ref-9">[9]</a></sup></span>
</p>
<p>
Through faith in Christ, God credits us with His righteousness — we receive tzaddik status not by achievement
but by union with Him who is the Righteous One. <span id="cite-10" class="cite-anchor">The path has always been faith; what has changed is that the One the sacrifices always pointed to has now come.
<sup class="ref"><a href="#ref-10">[10]</a></sup></span>
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>Blessed in Christ</em></p>
<p>
The <em>barak</em>/blessing David declared was always covenantal — God's favor resting on those in right standing with Him. The <em>tzaddikim</em> received it through faith, their sin covered year by year through sacrifice. But the blessing was bounded by the covenant's earthly scope: land, harvest, protection, long life — the <span class="tooltip">provisional blessings of Sinai<span class="tooltiptext">The blessings promised in the Mosaic covenant (Deuteronomy 28:1–14) were real but conditional and temporary — tied to Israel's covenant faithfulness, secured by sacrifices that could cover but not remove sin. They pointed forward to a greater and permanent blessing still to come.</span></span>.
</p>
<p>
<span id="cite-11" class="cite-anchor">Paul's language in Ephesians 1:3 deliberately bursts that scope open.<sup class="ref"><a href="#ref-11">[11]</a></sup></span> <em>Every</em> spiritual blessing — not the provisional blessings of Sinai, but the full <span class="tooltip">eschatological inheritance<span class="tooltiptext">Eschatological means pertaining to the "last things" — the final age inaugurated by Christ's resurrection. The inheritance is not earthly or temporary but eternal: justification, adoption, glorification, and the new creation. It is received now by faith and consummated at Christ's return.</span></span> of those united to the Righteous One. Justification. Adoption. Redemption. God does not give these because we have earned His favor, but because we are <span class="tooltip">found in Christ<span class="tooltiptext">To be "found in Christ" (Philippians 3:9) is to be so identified with Him by faith that His righteousness is credited as ours and our sin was credited to Him at the cross. Union with Christ is the ground of every spiritual blessing we receive — we do not stand before God in our own name but in His.</span></span> — He credits us with His righteous standing before the Father.
</p>
<p>
<span id="cite-12" class="cite-anchor">Among those blessings, Paul names the Holy Spirit as seal and guarantee.<sup class="ref"><a href="#ref-12">[12]</a></sup></span> The Spirit is not merely a comfort or a power for holy living — He is God's down payment on the full inheritance yet to be revealed. His <span class="tooltip">indwelling presence<span class="tooltiptext">The indwelling of the Holy Spirit refers to the Spirit taking up residence within the believer at baptism and faith (1 Corinthians 6:19; Romans 8:9). Unlike the Spirit's temporary presence in the Old Testament — resting on prophets or kings for a task — the New Covenant indwelling is permanent. The Spirit does not visit; He dwells. This is the fulfillment of Ezekiel 36:27: "I will put my Spirit within you."</span></span> in the believer is the pledge that what God began in us, He will bring to completion.
</p>
<p>
God blesses the righteous — and we are <span class="tooltip">righteous in Christ alone<span class="tooltiptext">Righteousness before God is not achieved by moral performance but received by faith. Christ's perfect obedience is credited (imputed) to the believer, so that God declares us just — not because of what we have done, but because of what Christ has done in our place. (Romans 4:5; 2 Corinthians 5:21)</span></span>, <span class="tooltip">by grace alone<span class="tooltiptext">Grace (Latin: gratia; Greek: charis) is God's unmerited favor — a gift freely given, with no prior claim on our part. Salvation originates entirely in God's initiative, not in human will or effort. (Ephesians 2:8–9; Romans 11:6)</span></span>, <span class="tooltip">through faith alone<span class="tooltiptext">Faith (Greek: pistis) is the instrument by which we receive what God gives in Christ — not a work we perform, but the open hand that receives the gift. Sola fide ("faith alone") is the channel of justification, recovered by Luther against the medieval addition of human merit. (Romans 3:28; Galatians 2:16)</span></span>.
</p>
<p>
<img src="pics/Allegorie-auf-Gesetz-und-Gnade.jpg" alt="Law and Gospel by Lucas Cranach the Elder" width="auto" height="500" style="border: 1px solid #888888;" />
<p>
Lucas Cranach the Elder, <em>Law and Gospel</em> (Gesetz und Gnade), c. 1529.
</p>
<p>
Painted in collaboration with Martin Luther to visually teach justification. The left panel shows Moses, the Law, and death driving a naked sinner toward condemnation — righteousness from the law, which only condemns. The right panel shows the crucified and risen Christ, his blood flowing directly onto that same sinner — the righteousness that comes from God, received through faith. The naked sinner covered by Christ's blood is the visual rendering of Philippians 3:9: "not having a righteousness of my own that comes from the law, but that which is through faith in Christ."
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
<hr>
<p><em>Shielded by God's Power & Crowned with Glory</em></p>
<p>
<span id="cite-13" class="cite-anchor">God applies that same shield/tzinnah — the comprehensive encircling shield — to believers through Christ.
He guards the believer with something more impenetrable than any physical shield.<sup class="ref"><a href="#ref-13">[13]</a></sup></span>
</p>
<p>
<span id="cite-14" class="cite-anchor">The crown of favor David describes anticipates the crown of glory — the honor restored to humanity in Christ.<sup class="ref"><a href="#ref-14">[14]</a></sup></span>
<span id="cite-15" class="cite-anchor">At the crucifixion, soldiers twisted a crown of thorns and placed it on His head in mockery — the Righteous One, who deserved every crown, was given thorns.<sup class="ref"><a href="#ref-15">[15]</a></sup></span>
The thorns were not incidental. They recalled the curse of the fall — God's declaration that the ground would bring forth thorns and thistles against sinful humanity. Christ bore that curse in His own flesh.
The exchange is the Gospel: He took the thorns so the righteous could be crowned. David's <em>atar</em> finds its fulfillment here — not merely anticipated in royal imagery, but accomplished at the cross.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em>
  </span>
</p>
</details>

<details class="study-section">
<summary>Lessons</summary>

<p>
<em>Prayer has a structure, not just a feeling.</em> You don't need the right emotional starting point to pray well — you need the right movements. Confess what's true, appeal to who God is, ask plainly for what you need, and let the prayer end in His character rather than your circumstances. David's movements through this psalm are a pattern you can borrow the next time the words won't come.
</p>
<p>
<em>Confidence in God is grounded in theology, not circumstances.</em> You don't have to wait for your situation to improve before you can trust Him. Reason from who God is — His holiness, His covenant faithfulness, His steadfast love — and let that settle you before anything else does. Build your confidence on His unchanging character, not on how today is going.
</p>
<p>
<em>The goal of prayer is a changed perspective, not always a changed situation.</em> Don't measure whether your prayer "worked" by whether your circumstances changed. Ask instead whether you see God, yourself, and your situation more clearly than when you started. That shift — not a solved crisis — is what prayer is for.
</p>
<p>
<em>You are not just shielded — you are crowned.</em> The verse does not close with a warrior barely holding against enemies; it closes with a king wearing divine favor. God's protection of the righteous is also God's dignity over them. To stand before God righteous by faith is not merely a defensive status — you are encircled with His delight, adorned with His favor. This is not how you feel in difficult seasons. It is what is already true.
</p>
<p>
  <span class="selah-marker">
    <em>SELAH</em> 
  </span>
</p>
</details>

<details class="study-section">
<summary>Prayer</summary>
<p>
Lord God, You bless the righteous — and I am only righteous because of what You have done in Christ.
I bring no merit, only trust in Your chesed. Cover me with Your favor like the large shield that leaves no side exposed.
Encircle me with Your presence. Let the enemies of my soul find no gap in Your protection.
Crown me not with what I deserve, but with what You delight to give — Your favor, Your mercy, Your righteousness.
For it is You, LORD, who bless. And I receive it by faith alone, in Christ alone.
</p>
  <span class="selah-marker">
    <em>AMEN</em> 
  </span>
</details>

<details class="study-section">
<summary>References</summary>
<div class="ref-list">
  
  <ol>
    <li id="ref-1"><a href="#cite-1" class="ref-back">↩</a> Genesis 12:2 — <em>"I will make you into a great nation, and I will bless you; I will make your name great, and you will be a blessing."</em> God's use of <em>barak</em> in the Abrahamic covenant establishes blessing as a covenantal category — not a reward for merit, but a sovereign promise to the chosen.</li>
    <li id="ref-2"><a href="#cite-2" class="ref-back">↩</a> Psalm 51 — David's great penitential psalm, written after his adultery with Bathsheba and the murder of Uriah. The same David declared righteous in Psalm 5 is the one who cried "I have sinned against you" in Psalm 51 — demonstrating that <em>tzaddik</em> status rests on covenant standing before God, not moral perfection.</li>
    <li id="ref-3"><a href="#cite-3" class="ref-back">↩</a> 1 Samuel 17:7 — <em>"The shaft of his spear was like a weaver's beam, and his spear's head weighed six hundred shekels of iron. And his shield-bearer [נֹשֵׂא הַצִּנָּה] went before him."</em> The same Hebrew word tzinnah (צִנָּה) used in Psalm 5:12 appears here — the large body shield carried before Goliath, covering him completely. David knew this shield firsthand; he chose the word deliberately.</li>
    <li id="ref-4"><a href="#cite-4" class="ref-back">↩</a> Numbers 6:25-26 — <em>"The LORD make his face shine on you and be gracious to you; the LORD turn his face toward you and give you peace."</em> The Aaronic blessing uses the same covenant vocabulary as Psalm 5:12 — face, favor, and peace — establishing that God's encircling protection of the righteous is rooted in the priestly blessing given to Israel.</li>
    <li id="ref-5"><a href="#cite-5" class="ref-back">↩</a> Psalm 103:4 — <em>"[God] who crowns you with steadfast love and mercy."</em> The same verb <em>atar</em> (encircle/crown) used in Psalm 5:12 appears here, confirming that God's favor is not merely defensive but carries royal dignity — the righteous are crowned, not just shielded.</li>
    <li id="ref-6"><a href="#cite-6" class="ref-back">↩</a> Hebrews 10:1-4 — <em>"For since the law has but a shadow of the good things to come instead of the true form of these realities, it can never, by the same sacrifices that are continually offered every year, make perfect those who draw near... it is impossible for the blood of bulls and goats to take away sins."</em> The OT sacrificial system covered sin provisionally; it was always oriented toward the One whose single sacrifice would remove it permanently (Hebrews 10:12-14).</li>
    <li id="ref-7"><a href="#cite-7" class="ref-back">↩</a> Acts 3:14, 7:52, 22:14 — three separate NT speakers (Peter, Stephen, Ananias) each independently identify Jesus as "the Righteous One" (ho dikaios), establishing it as a recognized Christological title in the early church.</li>
    <li id="ref-8"><a href="#cite-8" class="ref-back">↩</a> Hebrews 4:15 — <em>"one who in every respect has been tempted as we are, yet without sin."</em> Cf. 1 Peter 2:22 — <em>"He committed no sin, neither was deceit found in his mouth"</em>; 1 John 3:5 — <em>"in him there is no sin."</em> The NT is uniform: Christ's sinlessness is stated directly, not inferred from a title or article.</li>
    <li id="ref-9"><a href="#cite-9" class="ref-back">↩</a> 2 Corinthians 5:21 — <em>"For our sake he made him to be sin who knew no sin, so that in him we might become the righteousness of God."</em> The logic of imputation depends entirely on the sinlessness of the one whose righteousness is credited — a righteous-yet-sinful man cannot bear another's guilt and emerge as the righteous one.</li>
    <li id="ref-10"><a href="#cite-10" class="ref-back">&#x21A9;</a> Romans 4:3-8; 2 Corinthians 5:21; Philippians 3:9 &mdash; Together these establish the full arc: Abraham was justified by faith (<em>tzaddik</em> status through trust in God&rsquo;s promise); Christ became sin so that we might become the righteousness of God; and Paul counted his own law-keeping as loss, seeking only the righteousness that comes through faith in Christ.</li>
    <li id="ref-11"><a href="#cite-11" class="ref-back">&#x21A9;</a> Ephesians 1:3 &mdash; <em>&ldquo;Blessed be the God and Father of our Lord Jesus Christ, who has blessed us in Christ with every spiritual blessing in the heavenly places.&rdquo;</em> The phrase &ldquo;every spiritual blessing in the heavenly places&rdquo; is Paul&rsquo;s deliberate contrast with the earthly, conditional blessings of the Mosaic covenant. In Christ, the full scope of what God had promised &mdash; not just land and harvest, but adoption, redemption, and glory &mdash; is given freely to those united to Him.</li>
    <li id="ref-12"><a href="#cite-12" class="ref-back">&#x21A9;</a> Ephesians 1:13&ndash;14 &mdash; <em>&ldquo;In him you also, when you heard the word of truth, the gospel of your salvation, and believed in him, were sealed with the promised Holy Spirit, who is the guarantee of our inheritance until we acquire possession of it, to the praise of his glory.&rdquo;</em> The Greek word translated &ldquo;guarantee&rdquo; (&alpha;&rho;&rho;&alpha;&beta;&omega;&nu;, <em>arrabon</em>) was a commercial term meaning a down payment that legally obligated the full amount to follow. The Spirit&rsquo;s indwelling is God&rsquo;s binding pledge that the full inheritance of the believer will be delivered.</li>
    <li id="ref-13"><a href="#cite-13" class="ref-back">&#x21A9;</a> 1 Peter 1:5 &mdash; <em>&ldquo;[You] who by God&rsquo;s power are being guarded through faith for a salvation ready to be revealed in the last time.&rdquo;</em> Philippians 4:7 &mdash; <em>&ldquo;And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.&rdquo;</em></li>
    <li id="ref-14"><a href="#cite-14" class="ref-back">&#x21A9;</a> Psalm 8:5 / Hebrews 2:7 &mdash; <em>&ldquo;...you have crowned him with glory and honor.&rdquo;</em> Hebrews 2:7 quotes Psalm 8:5 directly; the author of Hebrews then applies it to Christ in v.9 &mdash; &ldquo;crowned with glory and honor because of the suffering of death.&rdquo; David&rsquo;s royal crown-language finds its ultimate referent in the crucified and risen Son.</li> 
    <li id="ref-15"><a href="#cite-15" class="ref-back">&#x21A9;</a> Matthew 27:29 &mdash; <em>&ldquo;and twisting together a crown of thorns, they put it on his head...&rdquo;</em> Cf. Mark 15:17; John 19:2. The crown of thorns connects directly to the curse of Genesis 3:18 &mdash; Christ bore the curse of the fall in His own flesh, making possible the exchange David&rsquo;s <em>atar</em> anticipates: the righteous crowned with favor.</li>
   </ol>
</div>
<p>
  <span class="selah-marker">
     <em>SELAH AMEN</em> 
  </span>
</p>
</details>
`
    },

  /* --- PSALM 6 --- */

  { label: "Introduction",
    title: "Psalm 6 — The First Penitential Psalm",
    image: "lyre.png",
    text: `
      <p>To the choirmaster: with stringed instruments; according to <span class="tooltip tooltip-down">The Sheminith<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D4;&#x05E9;&#x05BC;&#x05B0;&#x05DE;&#x05B4;&#x05D9;&#x05E0;&#x05B4;&#x05D9;&#x05EA;</span> <span class="transliteration">(haSheminith)</span></span><span class="definition-list"><span dir="rtl">&#x05E9;&#x05B0;&#x05DE;&#x05B4;&#x05D9;&#x05E0;&#x05B4;&#x05D9;</span> &#8212; (shemini) &#8220;eighth&#8221;<br>1. A lower-octave musical direction &#8212; suiting the somber tone<br>2. Possibly an 8-stringed instrument<br>3. A specific liturgical mode<br><small>Also appears in: Psalm 12 only</small></span></span></span>. A Psalm of David.</p>
    `,
    insight: `
<details class="study-section">
<summary>Overview</summary>
<p>
Psalm 6 is the first of the seven <span class="tooltip">Penitential Psalms<span class="tooltiptext">Seven psalms grouped since the patristic era for their themes of confession, sorrow over sin, and prayer for forgiveness: Psalms 6, 32, 38, 51, 102, 130, and 143. Together they trace the soul&#8217;s movement from sin&#8217;s exposure under the Law to mercy received through the Gospel.</span></span> &#8212; a category recognized by the church since the <span class="tooltip">patristic period<span class="tooltiptext">The era of the Church Fathers (roughly AD 100&#8211;750) &#8212; theologians such as Augustine, Origen, Chrysostom, and Jerome who shaped Christian doctrine through preaching, commentary, and creedal definition. Their readings of Scripture carry significant weight in confessional traditions as witnesses to how the early church understood the text.</span></span>. They form a complete portrait of the soul moving from exposed guilt to received forgiveness.
</p>
<p>
David is at his lowest: physically sick, emotionally crushed, surrounded by enemies, afraid that God&#8217;s discipline has become condemnation. The soul&#8217;s movement through the psalm is the movement of every penitent:
</p>
<ul style="display:flex;flex-direction:column;gap:0.75em;">
<li><strong>Terror</strong> (verses 1&#8211;3) &#8212; The soul stands under what feels like divine wrath. The body breaks. God&#8217;s presence is felt, but as threat rather than comfort &#8212; the question is not &#8220;where is God?&#8221; but &#8220;how long will He be angry?&#8221;</li>
<li><strong>Petition</strong> (verses 4&#8211;5) &#8212; The soul turns. Not in self-justification but in appeal to God&#8217;s <span class="tooltip">chesed<span class="tooltiptext">The Hebrew word for God&#8217;s covenant loyalty &#8212; often translated &#8220;steadfast love&#8221; or &#8220;lovingkindness.&#8221; A committed, faithful love, merciful and unearned, flowing from God&#8217;s own character rather than the recipient&#8217;s merit.</span></span>. The argument is entirely theological: <em>&#8220;save me for the sake of your steadfast love.&#8221;</em> The soul has nothing to offer; it pleads God&#8217;s character.</li>
<li><strong>Grief</strong> (verses 6&#8211;7) &#8212; Sorrow does its full work. Tears, sleeplessness, physical wasting. This is not theatrical; it is the honest cost of sin felt in the bones. The soul does not rush past the grief to get to the resolution.</li>
<li><strong>Resolution</strong> (verses 8&#8211;10) &#8212; Sudden, declarative, certain. Nothing external has changed &#8212; the enemies are still present, the body is still worn &#8212; but the soul is certain: <em>&#8220;The LORD has heard.&#8221;</em> The turn is not emotional recovery. It is faith receiving a word.</li>
</ul>
<p>
This fourfold movement is what makes <span class="tooltip">Hebrew lament<span class="tooltiptext">A recognized biblical prayer genre in which the psalmist brings suffering, fear, or confusion directly to God &#8212; roughly one-third of the Psalter takes this form. The typical movement runs from addressing God, to stating the complaint, to petitioning for help, to expressing trust, and closing with a vow of praise. Lament is not unbelief. It is faith speaking honestly. The defining mark of the form is the turn from raw pain to declared trust, without anything external having changed.</span></span> a distinct form of prayer &#8212; and a template the church has prayed in every generation.
</p>
</details>
<details class="study-section">
<summary>Structure</summary>
<ul style="display:flex;flex-direction:column;gap:0.75em;">
<li>verses 1&#8211;3 &#8212; Do not rebuke in wrath; description of suffering</li>
<li>verses 4&#8211;5 &#8212; Turn, deliver, save &#8212; for the sake of chesed</li>
<li>verses 6&#8211;7 &#8212; Physical toll: weeping, wasting eyes</li>
<li>verses 8&#8211;10 &#8212; Sudden resolution: The LORD has heard</li>
</ul>
</details>
<details class="study-section">
<summary>Law &amp; Gospel</summary>
<p>
Psalm 6 is a compressed Law and Gospel movement. The Law speaks first and fully: God&#8217;s wrath, the psalmist&#8217;s shaking bones, the grinding weight of divine displeasure. David does not minimize this &#8212; he feels it in his body (v. 2), in his soul (v. 3), in his sleepless nights (v. 6). The Law does its full work.
</p>
<p>
The hinge is v. 4: <em>&#8220;Save me for the sake of your <span class="tooltip">steadfast love<span class="tooltiptext"><span class="hebrew-row"><span class="hebrew-text" dir="rtl">&#x05D7;&#x05B6;&#x05E1;&#x05B6;&#x05D3;</span> <span class="transliteration">(chesed)</span></span><span class="definition-list">The covenant loyalty of God &#8212; faithful, merciful, and unearned. Not sentiment but commitment. God&#8217;s chesed is the ground on which every biblical prayer for forgiveness stands.</span></span></span>.&#8221;</em> David does not appeal to his own worthiness. He appeals to God&#8217;s character. This is the Gospel logic: mercy is received, not achieved.
</p>
<p>
The resolution (verses 8&#8211;10) is not earned by David&#8217;s grief or prayer &#8212; it simply arrives. &#8220;The LORD has heard.&#8221; The declaration precedes any visible change. This is how justification works: the word is spoken, and the soul is certain before the circumstances shift.
</p>
</details>
<details class="study-section">
<summary>Christ in the Psalm</summary>
<p>
The church has always heard more than David&#8217;s voice in Psalm 6. Augustine writes that these are the words of Christ in the members of his body &#8212; the Head praying through his people. But more directly: Christ prayed this psalm in his own person, not for his own sin, but for ours.
</p>
<p>
Hebrews 5:7 describes Jesus in Gethsemane: <em>&#8220;In the days of his flesh, Jesus offered up prayers and supplications, with loud cries and tears, to him who was able to save him from death.&#8221;</em> This is Psalm 6 made flesh. The shaking bones, the drenched pillow, the plea for deliverance &#8212; Jesus entered that place entirely, bearing the wrath David feared, so that we receive only the chesed David clung to.
</p>
<p>
The penitential psalms do not describe Christ&#8217;s personal sin &#8212; he had none. They describe the condition he assumed on our behalf. He was <em>rebuked in anger</em> (v. 1) so we would not be. He descended into abandonment so that our cry of <em>&#8220;How long?&#8221;</em> (v. 3) is already answered in him. When we pray Psalm 6, we pray it sheltered in his prior praying of it.
</p>
</details>
<details class="study-section">
<summary>Liturgical Use</summary>
<p>
Psalm 6 has occupied a fixed place in Christian worship since the early church, anchoring the <span class="tooltip">Seven Penitential Psalms<span class="tooltiptext">Assigned to Ash Wednesday devotion in medieval practice and prayed through Lent; Psalm 6 opens the sequence.</span></span> as a penitential season anchor.
</p>
<ul>
<li><strong>Lent / Ash Wednesday</strong> &#8212; The seven penitential psalms were prayed together on Ash Wednesday in medieval practice; Psalm 6 opens that sequence.</li>
<li><strong>Office of the Dead</strong> &#8212; Used in burial rites and prayers for the dying in both Roman and Lutheran traditions.</li>
<li><strong>Morning Prayer</strong> &#8212; Psalm 6 appears in the traditional Divine Hours rotation, fitting for beginning the day with honest confession before God.</li>
</ul>
<p>
In confessional Lutheran practice, Psalm 6 belongs to the penitential rhythm of the church year &#8212; not as a morbid exercise, but as the honest acknowledgment that we come to God empty-handed, relying entirely on his chesed.
</p>
</details>
<details class="study-section">
<summary>From the Church</summary>
<blockquote class="church-voice">
  <p>This psalm is the voice of one who is afraid &#8212; afraid not because God is absent, but because He is present and holy. Yet even in that fear, the soul turns toward God and not away. To cry out to God in terror is itself an act of trust. The one who fears only men falls silent; the one who fears God speaks.</p>
  <footer>&#8212; Augustine, <cite>Enarrationes in Psalmos</cite>, on Psalm 6 [paraphrase]</footer>
</blockquote>
<blockquote class="church-voice">
  <p>These are my dearest Psalms. In them a man is taught to know himself in the sight of God &#8212; and knowing himself, to flee not from God but toward Him. The soul that has never prayed Psalm 6 has not yet felt the full weight of its sin, and has therefore not yet tasted the full sweetness of forgiveness received.</p>
  <footer>&#8212; Martin Luther, <cite>Explanation of the Seven Penitential Psalms</cite>, 1517 [paraphrase]</footer>
</blockquote>
<blockquote class="church-voice">
  <p>Note where this psalm begins and where it ends: it opens in the minor key and closes in the major. Terror and trembling in the first verses; confidence and song in the last. Between them, a single turning point: &#8220;The LORD hath heard.&#8221; When a man knows that God has heard him, the whole tone of the soul is changed.</p>
  <footer>&#8212; Charles Spurgeon, <cite>Treasury of David</cite>, on Psalm 6 [paraphrase]</footer>
</blockquote>
<p>
  <span class="selah-marker">
     <em>SELAH AMEN</em> 
  </span>
</p>
</details>
`
  },

  { label: "Psalm 6:1",
    title: "Rebuke Me Not in Anger",
    image: "lyre.png",
    genre: "Penitential",
    parallelism: "Synonymous",
    conditions: ["guilt", "grief", "illness", "fear of God's discipline"],
    conditionAngle: "guilt and physical suffering under God's discipline, weeping through the night until the Lord hears",
    text: `
      <div class="verse-row">
        <div class="verse-num">6:1</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
    `,
    versions: {
      ESV: [`O LORD, rebuke me not in your anger,<br>nor discipline me in your wrath.<br><small>(ESV)</small>`],
      KJV: [`O LORD, rebuke me not in thine anger,<br>neither chasten me in thy hot displeasure.<br><small>(KJV)</small>`],
      NASB: [`O LORD, do not rebuke me in Your anger,<br>Nor discipline me in Your wrath.<br><small>(NASB)</small>`],
      NIV: [`LORD, do not rebuke me in your anger<br>or discipline me in your wrath.<br><small>(NIV)</small>`]
    },
    insight: `
<p>
David's opening petition is not a request to escape correction — he knows he deserves correction. He is asking God to correct him as a father does a son, not condemn him as a judge does an enemy. The distinction between divine discipline and divine wrath is the difference between being formed and being destroyed. David appeals to the relationship.
</p>
<p><strong>Literal Hebrew word order:</strong>
<br><span dir="rtl">יְהוָה אַל-בְּאַפְּךָ תוֹכִיחֵנִי וְאַל-בַּחֲמָתְךָ תְיַסְּרֵנִי</span>
<br>YHWH | not-in-your-anger | rebuke-me | and-not-in-your-wrath | discipline-me
</p>
<hr>
<span class="tooltip"><strong>rebuke me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">תוֹכִיחֵנִי</span>
  <span class="transliteration">(tokhikheni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">יָכַח</span> — (yakach) to rebuke, reprove, correct, argue a case
  <br>Hiphil imperfect — causative: "cause me to be reproved"
  <br>Legal/forensic: presenting a case in court
  <br>Wisdom: parental correction that leads to growth
</span>
<hr>
<small><strong>LXX:</strong> ἐλέγξῃς (elencxeis) — same root in John 16:8 (Spirit "convicts" the world of sin), 2 Tim 3:16 (Scripture profitable for "reproof"), Hebrews 12:5 ("do not despise the Lord's discipline/reproof"). The LXX links David's petition directly to the Spirit's ongoing corrective work in believers.</small>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Job 13:3, Proverbs 3:12, Isaiah 1:18, Habakkuk 1:12</small>
</span></span>

<span class="tooltip"><strong>in your anger</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">בְּאַפְּךָ</span>
  <span class="transliteration">(b'appekha)</span>
</span>
<span class="definition-list">
  <span dir="rtl">אַף</span> — (af) nose, nostril; by extension anger — heavy breathing through the nose = rage
  <br>An anthropomorphism rooted in physical sensation
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Exodus 15:8, Numbers 11:1, Psalm 2:5, Isaiah 48:9</small>
</span></span>

<span class="tooltip"><strong>discipline me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">תְיַסְּרֵנִי</span>
  <span class="transliteration">(t'yass'reni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">יָסַר</span> — (yasar) to discipline, chasten, instruct, correct
  <br>Piel imperfect — intensive: thorough, formative discipline
  <br>Parental image: a father forming his child toward wisdom
  <br>Distinguished from punishment aimed at destruction
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Deuteronomy 8:5, Proverbs 3:12, 19:18, Psalm 94:12</small>
</span></span>

<span class="tooltip"><strong>in your wrath</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">בַּחֲמָתְךָ</span>
  <span class="transliteration">(bakhamatekha)</span>
</span>
<span class="definition-list">
  <span dir="rtl">חֵמָה</span> — (khemah) burning anger, wrath, heat
  <br>From <span dir="rtl">חָמַם</span> (khamam) = to be hot
  <br>More intense than אַף (af): not just anger but burning wrath
  <br>Together af and khemah cover the full spectrum of divine anger
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Deuteronomy 29:23, Psalm 38:1, Jeremiah 10:24, Ezekiel 5:13</small>
</span></span>

<p><strong>The distinction David is making:</strong></p>
<ul>
<li><strong>Discipline</strong> (<span dir="rtl">יָסַר</span> yasar) — corrective, formative, the response of a father to a son. Painful but purposeful. <small>Proverbs 3:11&#8211;12; Hebrews 12:5&#8211;11</small></li>
<li><strong>Wrath</strong> (<span dir="rtl">חֵמָה</span> khemah) — condemning, consuming, the response of a judge to an enemy. Terminal.</li>
</ul>
<p>
David is not claiming innocence. He is appealing to relationship: "Correct me as Your son, not judge me as Your enemy." The same Law/Gospel tension that runs through all of the penitential psalms is alive in the very first verse: God must punish sin, and yet God has bound Himself in covenant to His people.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p><strong>Theological Exposition</strong></p>
<p>
The Law confronts David. He knows his sin — he does not plead "I didn't do it." The Law is doing its work: exposing sin, showing need. But David does not stop at Law. He appeals to the covenant name ("O LORD" — YHWH) as the grounds for the discipline being fatherly rather than condemning. This is the move from Law to Gospel: not "I'm righteous enough" but "You are bound to me in love."
</p>
<p>
For the Christian, the wrath David feared has been absorbed by Christ on the cross. <small>Romans 5:9; Romans 8:1</small> What remains for the believer is discipline, not condemnation. Hebrews 12 makes this explicit: "the Lord disciplines the one he loves" — God's correction of the believer is proof of sonship, not abandonment. <small>Hebrews 12:5&#8211;6</small>
</p>
<hr>
<blockquote class="church-voice">
  <p>Luther distinguished between two kinds of God's anger: one that punishes as a judge (condemning) and one that corrects as a father (forming). David's prayer, Luther argued, is not to escape God's hand but to remain under His fatherly hand rather than fall under His judicial hand. The truly penitent person does not flee from God but toward Him — which is itself a sign they are under grace, not wrath.</p>
  <footer>— Martin Luther, <cite>Explanation of the Seven Penitential Psalms</cite>, Psalm 6 [paraphrase]</footer>
</blockquote>
<hr>
<p><strong>New Testament Connections</strong></p>
<p>
<strong>"The Lord disciplines the one he loves, and chastises every son whom he receives."</strong> <small>Hebrews 12:6</small>
Hebrews 12:6 makes explicit what David prayed by faith: God's discipline of believers is parental, purposeful, and proof of belonging — not evidence of rejection.
</p>
<p>
<strong>"There is therefore now no condemnation for those who are in Christ Jesus."</strong> <small>Romans 8:1</small>
Romans 8:1 answers David's deepest fear. The wrath of a judge — condemnation — has been absorbed by Christ. For those in Christ, what remains is discipline, not condemnation.
</p>
<hr>
<details class="study-section">
<summary>Prayer</summary>
<p>
Lord, I know I deserve correction. I am not asking You to ignore my sin — I am asking You to correct me as a Father, not condemn me as a judge. I know Your wrath was poured out on Christ for my sake. So discipline me — form me, correct me. But let me know throughout that I am Your son, not Your enemy. Your discipline is love. I will receive it.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
</details>
`
  },

  { label: "Psalm 6:2-3",
    title: "Languishing — How Long?",
    image: "lyre.png",
    genre: "Penitential",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">6:2</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
      <div class="verse-row">
        <div class="verse-num">6:3</div>
        <div class="verse-content"><div data-verse-swap="1"></div></div>
      </div>
    `,
    versions: {
      ESV: [
        `Be gracious to me, O LORD, for I am languishing;<br>heal me, O LORD, for my bones are troubled.`,
        `My soul also is greatly troubled.<br>But you, O LORD — how long?<br><small>(ESV)</small>`
      ],
      KJV: [
        `Have mercy upon me, O LORD; for I am weak:<br>O LORD, heal me; for my bones are vexed.`,
        `My soul is also sore vexed:<br>but thou, O LORD, how long?<br><small>(KJV)</small>`
      ],
      NASB: [
        `Be gracious to me, O LORD, for I am pining away;<br>Heal me, O LORD, for my bones are dismayed.`,
        `And my soul is greatly dismayed;<br>But You, O LORD — how long?<br><small>(NASB)</small>`
      ],
      NIV: [
        `Have mercy on me, LORD, for I am faint;<br>heal me, LORD, for my bones are in agony.`,
        `My soul is in deep anguish.<br>How long, LORD, how long?<br><small>(NIV)</small>`
      ]
    },
    insight: `
<p>
David moves from appeal (v.1) to description and petition. He does not hide the severity of his condition — bones troubled, soul terrified, suffering bodily and spiritual together. Yet the verse does not end in despair. "But you, O LORD — how long?" is not hopelessness; it is the language of someone who still believes God is present and able to act. You do not ask "how long?" of a God who doesn't care.
</p>
<hr>
<span class="tooltip"><strong>Be gracious to me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">חָנֵּנִי</span>
  <span class="transliteration">(khanneni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">חָנַן</span> — (khanan) to be gracious, show favor, grant grace
  <br>Qal imperative — direct, urgent appeal
  <br>Root of חֵן (khein) = grace; Hananiah, John (Yochanan) = "The LORD is gracious"
</span>
<hr>
<small><strong>LXX:</strong> ἐλέησόν με (eleison me) — "have mercy on me." This is the origin of the <em>Kyrie Eleison</em> (Lord, have mercy) of the Divine Service. Every time the congregation sings the Kyrie, they are praying Psalm 6:2 in the LXX's voice.</small>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Genesis 43:29, Numbers 6:25, Psalm 4:1, Psalm 51:1, Psalm 123:3</small>
</span></span>

<span class="tooltip"><strong>I am languishing</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">אֻמְלַל אָנִי</span>
  <span class="transliteration">(umlal ani)</span>
</span>
<span class="definition-list">
  <span dir="rtl">אָמַל</span> — (amal) to languish, wither, fade, grow feeble
  <br>Pulal perfect (passive intensive) — "I am being made to wither completely"
  <br>Used of dried plants, exhausted people, failing nations — total depletion of vitality
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Isaiah 16:8, 24:4, 33:9; Hosea 4:3; Joel 1:10</small>
</span></span>

<span class="tooltip"><strong>heal me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">רְפָאֵנִי</span>
  <span class="transliteration">(r'fa'eni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">רָפָא</span> — (rafa) to heal, cure, restore
  <br>Qal imperative — direct appeal for divine healing
  <br>Root of the name Raphael ("God heals")
  <br>OT does not sharply separate physical and spiritual healing — both are asked here
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Exodus 15:26, Numbers 12:13, Psalm 30:2, Psalm 41:4, Isaiah 53:5</small>
</span></span>

<span class="tooltip"><strong>my bones are troubled</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">נִבְהֲלוּ עֲצָמַי</span>
  <span class="transliteration">(niv'halu atzamai)</span>
</span>
<span class="definition-list">
  <span dir="rtl">בָּהַל</span> — (bahal) to be terrified, troubled, dismayed, thrown into panic
  <br>Niphal perfect — passive: "my bones have been thrown into terror"
  <br><span dir="rtl">עֶצֶם</span> — (etzem) bone; in Hebrew thought, bones = the deepest innermost self
  <br>The terror has reached to the core of his being
  <br>This root (bahal) will echo in v.10 — David's enemies will be "greatly troubled" with the same word
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Genesis 2:23, Job 4:14, Proverbs 12:4, Psalm 31:10</small>
</span></span>

<span class="tooltip"><strong>my soul</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">נַפְשִׁי</span>
  <span class="transliteration">(nafshi)</span>
</span>
<span class="definition-list">
  <span dir="rtl">נֶפֶשׁ</span> — (nefesh) soul, being, life, self, appetite
  <br>Not the immaterial soul of Greek philosophy that contrasts with body
  <br>In Hebrew: the whole living person — the self as an animated being
  <br>When nefesh is troubled, the whole person is troubled — body and soul inseparable
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Genesis 2:7, Deuteronomy 6:5, Psalm 42:5-6, Matthew 10:28</small>
</span></span>

<span class="tooltip"><strong>how long?</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">עַד מָתַי</span>
  <span class="transliteration">(ad matai)</span>
</span>
<span class="definition-list">
  "Until when?" / "How long?"
  <br>Classic Hebrew lament formula — appears ~17 times in the Psalms alone
  <br>NOT an expression of despair but of active faith: you ask "how long?" only of someone you believe will act
  <br>The question implies: "I know You will — I'm asking when"
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 13:1-2, 35:17, 74:10, 79:5, 80:4, 89:46, 90:13; Revelation 6:10</small>
</span></span>

<p>
The verse breaks off mid-sentence: "But you, O LORD —" This is <em>aposiopesis</em> — a sudden silence, a sentence deliberately left incomplete. David cannot finish it. The suffering is too great to articulate. But the very turning toward God ("But YOU, O LORD") in the middle of breaking off is itself the prayer. God hears the incomplete sentence.
</p>
<p>
This is the deepest form of multilayered prayer (cf. Psalm 5:1) — beyond words, beyond groaning, into the sheer turning of the face toward God.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p><strong>Theological Exposition</strong></p>
<p>
Two requests in v.2 — "be gracious" and "heal me" — reveal that David is asking for what he cannot produce himself. He is not confessing a recovery plan; he is confessing total depletion. <em>Umlal</em> (languishing) describes someone with no resources left. Grace meets humanity at exactly this point: at the end of human capacity.
</p>
<p>
<strong>Body and soul unity:</strong> Hebrew anthropology does not separate spiritual from physical. David's bones are troubled AND his soul is troubled — they are the same person in distress. This challenges any view that divorces spiritual suffering from bodily suffering. God heals the whole person.
</p>
<hr>
<blockquote class="church-voice">
  <p>Augustine read "my bones are troubled" as the whole person — body and soul together — being drawn into spiritual anguish before God. He argued that the Psalm teaches us true prayer does not leave the body behind; the whole self comes before God in petition. Nothing is hidden, nothing excluded from the cry.</p>
  <footer>— Augustine, <cite>Enarrationes in Psalmos</cite>, Psalm 6 [paraphrase]</footer>
</blockquote>
<hr>
<p><strong>New Testament Connections</strong></p>
<p>
<strong>The Kyrie Eleison:</strong> The LXX rendered "be gracious to me" as <em>eleison me</em> — "have mercy on me." This became the Kyrie Eleison of the liturgy, prayed by the whole congregation at the start of the Divine Service. Psalm 6:2 is one of the most prayed verses in Christian history — most worshipers just don't know it. <small>Kyrie Eleison, Divine Service &#8212; from LXX Psalm 6:2</small>
</p>
<p>
<strong>"How long, O Lord?"</strong> The martyred saints under the altar in Revelation 6:10 cry <em>ad matai</em> — "how long?" to God. The lament prayer of Psalm 6 is still being prayed at the end of time. It is not a sign of weak faith but the persistent prayer of those who know God will act. <small>Revelation 6:10</small>
</p>
<p>
<strong>"He offered up prayers and supplications, with loud cries and tears."</strong> <small>Hebrews 5:7</small>
Hebrews 5:7 describes Jesus in Gethsemane using language that echoes the lament psalms. Jesus prayed "how long?" before the Father. He brought bones and soul before God in anguish. Our lament is not merely permitted — it was modeled by Christ.
</p>
<hr>
<p><em>Prayer</em></p>
<p>
Lord, I am languishing. My resources are gone. I am not coming to You with a recovery plan — I am coming because I have nothing left. Be gracious to me. Heal what is broken. I cannot tell You how long or when it will end. But You, O LORD — that is all I have. Receive the broken sentence. You know what it means.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
`
  },

  { label: "Psalm 6:4-5",
    title: "Turn, O LORD — The Chesed Appeal",
    image: "lyre.png",
    genre: "Penitential",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">6:4</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
      <div class="verse-row">
        <div class="verse-num">6:5</div>
        <div class="verse-content"><div data-verse-swap="1"></div></div>
      </div>
    `,
    versions: {
      ESV: [
        `Turn, O LORD, deliver my soul;<br>save me for the sake of your steadfast love.`,
        `For in death there is no remembrance of you;<br>in Sheol who will give you praise?<br><small>(ESV)</small>`
      ],
      KJV: [
        `Return, O LORD, deliver my soul:<br>oh save me for thy mercies' sake.`,
        `For in death there is no remembrance of thee:<br>in the grave who shall give thee thanks?<br><small>(KJV)</small>`
      ],
      NASB: [
        `Return, O LORD, rescue my soul;<br>Save me because of Your lovingkindness.`,
        `For there is no mention of You in death;<br>In Sheol who will give You thanks?<br><small>(NASB)</small>`
      ],
      NIV: [
        `Turn, LORD, and deliver me;<br>save me because of your unfailing love.`,
        `Among the dead no one proclaims your name.<br>Who praises you from the realm of the dead?<br><small>(NIV)</small>`
      ]
    },
    insight: `
<p>
David's petition sharpens to three imperatives: turn, deliver, save. The ground for all three is not his own righteousness but God's <em>chesed</em> — covenantal steadfast love. Then in v.5, David makes a striking rhetorical move: he argues that God should save him for God's own sake, because the dead cannot praise.
</p>
<hr>
<span class="tooltip"><strong>Turn</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">שׁוּבָה</span>
  <span class="transliteration">(shuvah)</span>
</span>
<span class="definition-list">
  <span dir="rtl">שׁוּב</span> — (shuv) to turn, return, come back
  <br>Qal imperative — "Turn!" The same verb used for repentance
  <br>David asks God to turn His face back — not from sin, but from His apparent hiddenness
  <br>This root echoes in v.10: David's enemies will "turn back" (shuv) in shame — deliberate reversal
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Numbers 10:36, Psalm 80:3, Psalm 90:13, Lamentations 5:21, Zechariah 1:3</small>
</span></span>

<span class="tooltip"><strong>deliver my soul</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">חַלְּצָה נַפְשִׁי</span>
  <span class="transliteration">(khaltza nafshi)</span>
</span>
<span class="definition-list">
  <span dir="rtl">חָלַץ</span> — (khalatz) to draw out, pull free, rescue, deliver
  <br>Piel imperative — intensive: "draw me completely free"
  <br>Image: pulling someone out of a pit, a trap, a net — extraction from danger
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 18:19, 34:7, 60:5, 116:8; Isaiah 58:6</small>
</span></span>

<span class="tooltip"><strong>save me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">הוֹשִׁיעֵנִי</span>
  <span class="transliteration">(hoshi'eni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">יָשַׁע</span> — (yasha) to save, deliver, bring to safety
  <br>Hiphil imperative — causative: "cause me to be saved"
  <br>This is the exact root of the name <strong>יֵשׁוּעַ (Yeshua / Jesus)</strong> — "YHWH saves"
  <br>Every messianic "save me!" in the Psalms is already praying in the name of the One who would come
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 3:7, 7:1, 12:1; Matthew 1:21; Acts 4:12</small>
</span></span>

<span class="tooltip"><strong>for the sake of your steadfast love</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">לְמַעַן חַסְדֶּךָ</span>
  <span class="transliteration">(l'ma'an chasd'kha)</span>
</span>
<span class="definition-list">
  <span dir="rtl">חֶסֶד</span> — (chesed) steadfast love, covenantal loyalty, lovingkindness
  <br><span dir="rtl">לְמַעַן</span> — (l'ma'an) for the sake of, on account of
  <br>David grounds the entire petition NOT in his own righteousness but in God's covenant character
  <br>Not "I deserve this" but "You are this — and You have bound Yourself to me"
</span>
<hr>
<small><strong>LXX:</strong> ἕνεκεν τοῦ ἐλέους σου — "for the sake of your mercy/eleos." This is the same word used in "Blessed are the merciful" (Matthew 5:7) and "I desire mercy, not sacrifice" (Matthew 9:13 quoting Hosea 6:6). Chesed/eleos threads from David through Jesus' own teaching.</small>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 5:7, 25:7, 31:16, 44:26, 51:1; Exodus 34:6-7</small>
</span></span>

<p>
Three imperatives — turn → deliver → save — describe a complete rescue operation:
</p>
<ul>
<li><strong>שׁוּבָה (Turn)</strong> — God must first turn His face back (relational)</li>
<li><strong>חַלְּצָה (Deliver)</strong> — draw David out of danger (active extraction)</li>
<li><strong>הוֹשִׁיעֵנִי (Save)</strong> — bring him to safety (completed rescue)</li>
</ul>
<hr>
<p><strong>The Sheol Argument (v.5)</strong></p>
<span class="tooltip"><strong>in Sheol</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">בִּשְׁאוֹל</span>
  <span class="transliteration">(bisheol)</span>
</span>
<span class="definition-list">
  שְׁאוֹל — (Sheol) the realm of the dead; the underworld
  <br>In OT understanding: a place of shadowy existence, cut off from the living covenant community and temple worship
  <br>Not hell in the NT sense — the grave / realm of the dead before resurrection
</span>
<hr>
<small><strong>LXX:</strong> ἐν τῷ ᾍδῃ (in Hades) — the same word Peter uses in Acts 2:27 (quoting Psalm 16:10), and Jesus uses in Matthew 16:18 ("gates of Hades will not prevail"). Sheol/Hades is the domain Christ overcomes in His resurrection.</small>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Genesis 37:35, Psalm 16:10, 49:14-15, Isaiah 14:9-15, Acts 2:27</small>
</span></span>

<p>
David's argument in v.5: "Save me so I can keep praising You. In Sheol, no one praises."
</p>
<p>
This is NOT crass bargaining. The theological logic:
</p>
<ol>
<li>God is glorified when His people praise Him <small>Psalm 22:23; Isaiah 43:21; John 4:23&#8211;24</small></li>
<li>The dead in Sheol are cut off from the covenant community's active praise <small>Psalm 88:10&#8211;12; Isaiah 38:18</small></li>
<li>Therefore saving David gains God a living worshiper</li>
</ol>
<p>
The argument reflects OT theology at a specific stage — the full hope of bodily resurrection and eternal praise was still emerging. David prays within his understanding, and God honors it. The Sheol argument is ultimately transcended by the Resurrection: Christ has conquered death, and those who die in faith are with Christ, not silenced. <small>Daniel 12:2; Job 19:25&#8211;27; 1 Corinthians 15:20&#8211;22; Philippians 1:21&#8211;23</small> But David's instinct — that God's glory is served by the praise of His people — is permanently valid.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p><strong>Theological Exposition — Chesed as the Ground of All Prayer</strong></p>
<p>
"For the sake of your steadfast love" is the defining phrase. David does not appeal to his merit, his track record, his sacrifices. He appeals to <em>chesed</em> — God's covenantal character. This is LCMS Lutheran theology at its root: prayer is not meritorious. It moves toward God on the basis of what God has already established — His covenantal love.
</p>
<p>
The NT equivalent is prayer "in Jesus' name" — not a formula but a ground. We approach God not because we deserve access but because Christ is our chesed, our covenantal standing before the Father.
</p>
<hr>
<blockquote class="church-voice">
  <p>Luther argued that "for the sake of your steadfast love" is the only true ground of prayer. Prayer that appeals to human merit is self-glorifying. But prayer that appeals to God's promise and covenant love is prayer that God Himself established — and therefore must honor. David's petition is not "save me because I am worth saving" but "save me because You have committed to be this kind of God."</p>
  <footer>— Martin Luther, <cite>Explanation of the Seven Penitential Psalms</cite>, Psalm 6 [paraphrase]</footer>
</blockquote>
<hr>
<p><strong>New Testament Connections</strong></p>
<p>
<strong>The name hidden in the petition:</strong> <em>Hoshi'eni</em> — "save me!" — from the root יָשַׁע (yasha). This is the exact root of Yeshua (Jesus). Matthew 1:21: "You shall call his name Jesus, for he will save his people from their sins." <small>cf. Acts 4:12</small> Every messianic "save me!" in the Psalms is already praying in the name of the One who would answer.
</p>
<p>
<strong>Resurrection as the answer to Sheol:</strong> "Death is swallowed up in victory. O death, where is your sting?" <small>1 Corinthians 15:54&#8211;55; Acts 2:24, 31&#8211;32</small> The fear David articulated — that death silences praise — is answered definitively in the empty tomb. Christ rose from Sheol, and those who die in Him are with Him, not silent.
</p>
<hr>
<p><em>Prayer</em></p>
<p>
Turn to me, Lord. Not because I deserve it — I know I do not. Turn to me for the sake of Your steadfast love, for the sake of what You have promised, for the sake of the Christ who is Your covenant in person. Draw me out. Save me, Yeshua — for that is Your name and Your nature. And let me live to praise You, here, in the land of the living.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
`
  },

  { label: "Psalm 6:6-7",
    title: "Weeping Through the Night",
    image: "lyre.png",
    genre: "Penitential",
    parallelism: "Synonymous",
    text: `
      <div class="verse-row">
        <div class="verse-num">6:6</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
      <div class="verse-row">
        <div class="verse-num">6:7</div>
        <div class="verse-content"><div data-verse-swap="1"></div></div>
      </div>
    `,
    versions: {
      ESV: [
        `I am weary with my moaning;<br>every night I flood my bed with tears;<br>I drench my couch with my weeping.`,
        `My eye wastes away because of grief;<br>it grows weak because of all my foes.<br><small>(ESV)</small>`
      ],
      KJV: [
        `I am weary with my groaning;<br>all the night make I my bed to swim;<br>I water my couch with my tears.`,
        `Mine eye is consumed because of grief;<br>it waxeth old because of all mine enemies.<br><small>(KJV)</small>`
      ],
      NASB: [
        `I am worn out with my sighing;<br>Every night I make my bed swim,<br>I dissolve my couch with my tears.`,
        `My eye has wasted away with grief;<br>It has become old because of all my adversaries.<br><small>(NASB)</small>`
      ],
      NIV: [
        `I am worn out from my groaning.<br>All night long I flood my bed with weeping<br>and drench my couch with tears.`,
        `My eyes grow weak with sorrow;<br>they fail because of all my foes.<br><small>(NIV)</small>`
      ]
    },
    insight: `
<p>
David now gives us a physical record of sustained grief: exhausted from groaning, eyes failing, tears so constant they soak the bed. This is not metaphor for emotional difficulty — this is bodily deterioration. These two verses sit at the lowest point of the psalm before the sudden reversal in v.8. The descent must reach the bottom before the turn.
</p>
<hr>
<span class="tooltip"><strong>I am weary</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">יָגַעְתִּי</span>
  <span class="transliteration">(yaga'ti)</span>
</span>
<span class="definition-list">
  <span dir="rtl">יָגַע</span> — (yaga) to toil, labor, be exhausted
  <br>Qal perfect — "I have become exhausted" — not passing fatigue but a state of depletion
  <br>Used for the exhaustion of hard labor, soldiers after battle, travelers in the wilderness
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Genesis 19:11, Isaiah 40:28-31, Jeremiah 51:58, Habakkuk 2:13</small>
</span></span>

<span class="tooltip"><strong>my moaning</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">בְּאַנְחָתִי</span>
  <span class="transliteration">(b'ankhat)</span>
</span>
<span class="definition-list">
  <span dir="rtl">אַנְחָה</span> — (anakhah) groaning, sighing, moaning
  <br>From <span dir="rtl">אָנַח</span> (anakh) = to sigh, groan — an involuntary, sustained expression of pain
  <br>Not the articulate prayer of verses 1–4 but the pre-verbal sound that comes from deep anguish
  <br>Connects to Psalm 5:1 — the "groaning" (hagigi) beneath the words
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 5:1, 31:10, 38:9; Lamentations 1:22; Romans 8:26</small>
</span></span>

<span class="tooltip"><strong>I flood my bed</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">אַשְׂחֶה מִטָּתִי</span>
  <span class="transliteration">(ash'kheh mitati)</span>
</span>
<span class="definition-list">
  <span dir="rtl">שָׂחָה</span> — (sakhah) to swim, float — used here metaphorically for tears overflowing
  <br>"I cause my bed to swim" — the image of tears so plentiful the bed is soaked
  <br>A rare and vivid word; its rarity signals an extreme condition
</span>
</span></span>

<span class="tooltip"><strong>my eye wastes away</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">עָשְׁשָׁה עֵינִי</span>
  <span class="transliteration">(ashshah eini)</span>
</span>
<span class="definition-list">
  <span dir="rtl">עָשַׁשׁ</span> — (ashah) to waste away, be consumed — a rare word
  <br>Only a handful of occurrences in the Hebrew Bible; rarity emphasizes the extreme
  <br>Eyes grow dim, fail — physical sign of prolonged weeping and grief
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Psalm 31:9-10, Lamentations 5:17</small>
</span></span>

<span class="tooltip"><strong>because of grief</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">מִכַּעַס</span>
  <span class="transliteration">(mikka'as)</span>
</span>
<span class="definition-list">
  <span dir="rtl">כַּעַס</span> — (ka'as) grief, vexation, anger, emotional agitation
  <br>Not just sadness — a churning, turbulent inner state
  <br>Same root as Hannah's grief before she prayed for a son (1 Samuel 1:16)
</span>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: 1 Samuel 1:16, Ecclesiastes 1:18, 2:23; Proverbs 12:16</small>
</span></span>

<p>
<strong>The body as witness to the soul:</strong> David gives the physical record of sustained grief — exhaustion, groaning, soaked bedding, failing eyes. The Psalm is teaching that grief makes legitimate bodily claims. The emotion is not "just in your head" — it lives in the bones (v.2), the eyes (v.7), the bed (v.6). When someone is physically depleted by grief, their body is accurately reporting what is happening to the whole person.
</p>
<p>
The enemy appears for the first time since v.1 in v.7b: "because of all my foes." David's suffering is not only spiritual — it is the fruit of sustained opposition and persecution. The Psalms do not separate spiritual, emotional, and physical suffering into separate compartments. They treat the whole person under attack.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<blockquote class="church-voice">
  <p>Spurgeon observed that David's tears were themselves a form of prayer — that there is "a language in tears which God understands." The night weeping of Psalm 6 is not faithlessness but raw trust: David does not hide from God in his grief, he brings it to God. Even the soaked bed is laid before the Lord. Grief brought to God is already turning toward faith.</p>
  <footer>— Charles Spurgeon, <cite>The Treasury of David</cite>, Psalm 6 [paraphrase]</footer>
</blockquote>
<hr>
<p><strong>New Testament Connections</strong></p>
<p>
<strong>"Jesus wept."</strong> <small>John 11:35</small> The Son of God cried at the tomb of Lazarus. He does not stand over human grief as an observer — He enters it. He who "bore our griefs and carried our sorrows" <small>Isaiah 53:4</small> wept at the same kind of loss that reduces David to soaking his bed with tears.
</p>
<p>
<strong>"The Spirit himself intercedes for us with groanings too deep for words."</strong> <small>Romans 8:26</small> Paul's description of the Spirit interceding with "groanings" is the NT completion of David's anakhah (v.6). The Spirit prays the prayers we cannot form. When David's words run out and only the moaning remains, the Spirit is already interceding in that gap.
</p>
<hr>
<p><em>Prayer</em></p>
<p>
Lord, I am exhausted. I have been groaning so long my body is worn out. My nights are long. I lay all of this before You — not to complain but because You are the only One I can bring this to. You saw David's soaked bed. You see mine. Jesus wept. The Spirit groans when I cannot pray. Receive my tears as prayer. Be near in this night.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
`
  },

  { label: "Psalm 6:8-10",
    title: "The LORD Has Heard",
    image: "lyre.png",
    genre: "Penitential",
    parallelism: "Synthetic",
    text: `
      <div class="verse-row">
        <div class="verse-num">6:8</div>
        <div class="verse-content"><div data-verse-swap="0"></div></div>
      </div>
      <div class="verse-row">
        <div class="verse-num">6:9</div>
        <div class="verse-content"><div data-verse-swap="1"></div></div>
      </div>
      <div class="verse-row">
        <div class="verse-num">6:10</div>
        <div class="verse-content"><div data-verse-swap="2"></div></div>
      </div>
    `,
    versions: {
      ESV: [
        `Depart from me, all you workers of evil,<br>for the LORD has heard the sound of my weeping.`,
        `The LORD has heard my plea;<br>the LORD accepts my prayer.`,
        `All my enemies shall be ashamed and greatly troubled;<br>they shall turn back and be put to shame in a moment.<br><small>(ESV)</small>`
      ],
      KJV: [
        `Depart from me, all ye workers of iniquity;<br>for the LORD hath heard the voice of my weeping.`,
        `The LORD hath heard my supplication;<br>the LORD will receive my prayer.`,
        `Let all mine enemies be ashamed and sore vexed:<br>let them return and be ashamed suddenly.<br><small>(KJV)</small>`
      ],
      NASB: [
        `Depart from me, all you who do iniquity,<br>For the LORD has heard the voice of my weeping.`,
        `The LORD has heard my supplication,<br>The LORD receives my prayer.`,
        `All my enemies will be ashamed and greatly dismayed;<br>They shall turn back, they will suddenly be ashamed.<br><small>(NASB)</small>`
      ],
      NIV: [
        `Away from me, all you who do evil,<br>for the LORD has heard my weeping.`,
        `The LORD has heard my cry for mercy;<br>the LORD accepts my prayer.`,
        `All my enemies will be overwhelmed with shame and anguish;<br>they will turn back and suddenly be put to shame.<br><small>(NIV)</small>`
      ]
    },
    insight: `
<p>
Nothing external changed between v.7 and v.8. No rescue arrived. No enemy fled. No healing came. But David turns completely — and declares with certainty: "The LORD has heard." This is what Hebrew lament is designed to do. It does not end in despair. It ends in the certainty of a God who hears. The act of bringing suffering fully before God in honest prayer produces a confidence that cannot be manufactured through willpower or positive thinking.
</p>
<p>
The resolution cascades across three verses:
</p>
<ul>
<li>v.8 — God heard <em>the sound of my weeping</em> (the inarticulate cry)</li>
<li>v.9 — God heard <em>my plea</em>; God <em>accepts</em> my prayer (the articulate petition)</li>
<li>v.10 — Enemies <em>will</em> be ashamed — future certainty stated as accomplished fact</li>
</ul>
<hr>
<span class="tooltip"><strong>Depart from me</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">סוּרוּ מִמֶּנִּי</span>
  <span class="transliteration">(suru mimmenni)</span>
</span>
<span class="definition-list">
  <span dir="rtl">סוּר</span> — (sur) to turn aside, depart, leave
  <br>Qal imperative plural — a direct command; David dismisses his enemies with authority
  <br>This authority comes entirely from v.8b: "for the LORD has heard"
  <br>The command is only possible because of the prior declaration of God's action
</span>
<hr>
<small><strong>LXX:</strong> ἀπόστητε ἀπ᾿ ἐμοῦ πάντες οἱ ἐργαζόμενοι τὴν ἀνομίαν — "Depart from me, all you workers of lawlessness." Jesus quotes this <strong>directly and verbatim</strong> in Matthew 7:23. See NT Connections.</small>
<span class="tt-divider"></span>
<small class="references">Biblical Usage: Matthew 7:23, Luke 13:27, Matthew 25:41</small>
</span></span>

<span class="tooltip"><strong>the sound of my weeping</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">קוֹל בְּכִיִּי</span>
  <span class="transliteration">(kol b'khiyi)</span>
</span>
<span class="definition-list">
  <span dir="rtl">קוֹל</span> — (kol) voice, sound
  <br><span dir="rtl">בְּכִי</span> — (bekhi) weeping
  <br>God heard the SOUND — not structured words but the cry of grief itself
  <br>God heard the crying before it was a formed prayer
</span>
</span></span>

<span class="tooltip"><strong>greatly troubled</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">יִבָּהֲלוּ מְאֹד</span>
  <span class="transliteration">(yivvahalu me'od)</span>
</span>
<span class="definition-list">
  <span dir="rtl">בָּהַל</span> — (bahal) to be terrified, troubled, dismayed
  <br>This is the <strong>same root</strong> used in verses 2–3: David's bones were "troubled" (bahal); his soul was "greatly troubled" (bahal me'od)
  <br>Now his enemies are "greatly troubled" (bahal me'od) — the word has turned back on them
  <br>What was done to David is now done by God to his enemies
</span>
</span></span>

<span class="tooltip"><strong>they shall turn back</strong><span class="tooltiptext">
<span class="hebrew-row">
  <span class="hebrew-text" dir="rtl">יָשֻׁבוּ</span>
  <span class="transliteration">(yashuvu)</span>
</span>
<span class="definition-list">
  <span dir="rtl">שׁוּב</span> — (shuv) to turn, return
  <br>Same root as "Turn" (shuvah) in v.4 — David asked God to turn toward him
  <br>Now his enemies turn back in shame — the shuv David asked of God now happens to his enemies
  <br>Deliberate echo: prayer answered in structural reversal
</span>
</span></span>

<p><strong>The Circular Structure of Psalm 6</strong></p>
<p>
Hebrew poetry uses verbal echoes to signal resolution. In Psalm 6, the words used for David's affliction are turned back onto his enemies:
</p>
<ul>
<li>v.3: David is "greatly troubled" (<span dir="rtl">נִבְהֲלָה מְאֹד</span> — bahal me'od)</li>
<li>v.10: David's enemies are "greatly troubled" (<span dir="rtl">יִבָּהֲלוּ מְאֹד</span> — bahal me'od)</li>
<li>v.4: David asks God to "turn" (<span dir="rtl">שׁוּבָה</span> — shuvah) toward him</li>
<li>v.10: David's enemies "turn back" (<span dir="rtl">יָשֻׁבוּ</span> — yashuvu) in shame</li>
</ul>
<p>
The resolution is not merely David's relief — it is a complete structural reversal. The terror that was on David, the turning that David sought, now falls on his enemies. God's hearing repositions everything.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN</em> ]
  </span>
</p>
<hr>
<p><strong>Theological Exposition — The Certainty That Comes Through Lament</strong></p>
<p>
The confidence of v.9 is stated with triple emphasis: "The LORD has heard my plea; the LORD accepts my prayer." The repetition of "the LORD" (YHWH) is deliberate — not chance, not fate, not a general deity, but the covenant God who made promises. This is the foundation of confidence: not circumstances, but the character of the One who hears.
</p>
<p>
This is also the theology of lament: the act of bringing suffering before God in honest prayer — the groaning, the weeping, the incomplete sentences, the "how long?" — does something. It does not change God's mind (He already knew). It changes the posture of the one praying. David prayed fully, brought everything before God, and came out the other side certain. The Psalms teach us that lament is not the opposite of faith — it is faith working through suffering.
</p>
<hr>
<blockquote class="church-voice">
  <p>Bonhoeffer wrote that the Psalms are first the prayer of Jesus Christ and only through Him our prayer. The certainty at the end of Psalm 6 — "The LORD has heard" — is most fully true in Christ, who prayed with loud cries and tears (Hebrews 5:7) and was heard. When we pray Psalm 6:9, we pray in and through the One whose prayer God definitively answered in the Resurrection.</p>
  <footer>— Dietrich Bonhoeffer, <cite>The Psalms: The Prayer Book of the Bible</cite>, 1940 [paraphrase]</footer>
</blockquote>
<hr>
<p><strong>New Testament Connections — Jesus Quotes This Verse at the Final Judgment</strong></p>
<p>
The most significant NT connection in all of Psalm 6:
</p>
<p>
<strong>Psalm 6:8 (LXX):</strong> "Depart from me, all you workers of lawlessness"
<br><strong>Matthew 7:23:</strong> Jesus says at the judgment: "I never knew you; depart from me, you workers of lawlessness" — a <em>direct quotation</em> of the LXX. <small>Matthew 7:23; Luke 13:27; Matthew 25:41</small>
</p>
<p>
What this means:
</p>
<ol>
<li>Jesus applies to Himself the words of the vindicated Psalmist. He is the ultimate David — the one whose prayer God has heard — speaking with final eschatological authority.</li>
<li>The "workers of iniquity" who persecuted David become, eschatologically, those who claimed to serve Jesus but did not know Him.</li>
<li>David's confidence — "depart from me, for God has heard my prayer!" — becomes Christ's final verdict at the judgment. The psalm's resolution is not merely historical; it is eschatological.</li>
</ol>
<p>
<strong>"He offered up prayers and supplications, with loud cries and tears, to him who was able to save him from death, and he was heard because of his reverence."</strong> <small>Hebrews 5:7</small>
</p>
<p>
Hebrews 5:7 describes Jesus in Gethsemane using lament psalm language. Jesus prayed Psalm 6. He was heard. The answer was the Resurrection. Our confidence that God hears us is anchored in the fact that God definitively heard the perfect Pray-er — and raised Him on the third day. <small>Romans 8:34; 1 John 2:1&#8211;2; Acts 2:24, 31&#8211;32</small>
</p>
<hr>
<p><em>Prayer</em></p>
<p>
Lord, You have heard. You heard the sound of my weeping — not just my formed words but the sound itself, the cry in the night. You heard my plea. You accept my prayer. I declare it: the LORD has heard. And so I speak to whatever opposes me — depart. Not because I am strong, but because God is for me. Not because my enemies are small, but because the One who hears me is great. I end where David ends: in certainty not because circumstances changed but because You are who You are. The LORD has heard. That is enough.
</p>
<p>
  <span class="selah-marker">
    [ <em>SELAH AMEN &amp; AMEN — END OF PSALM 6</em> ]
  </span>
</p>
`
  },
];
  
 

