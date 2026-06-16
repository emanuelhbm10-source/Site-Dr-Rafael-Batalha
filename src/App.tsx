import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Instagram, 
  MapPin, 
  Phone, 
  Award, 
  Activity, 
  Baby, 
  Stethoscope, 
  Bone, 
  CheckCircle2, 
  ChevronRight,
  ChevronLeft,
  Star,
  Clock,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CONTACT_PHONE = "556699109960";
const CONTACT_MESSAGE = "Olá, vim pelo site e gostaria de agendar uma consulta com o Dr Rafael Batalha";
const CONTACT_WHATSAPP = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(CONTACT_MESSAGE)}`;
const INSTAGRAM_URL = "https://www.instagram.com/dr.rafael_batallha";

function WhatsappIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67-.148-.197 0-.394.048-.569.148-.175.1-.67.495-.818.667-.148.172-.296.198-.593.049-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.672-1.62-.922-2.22-.242-.584-.487-.504-.67-.514-.174-.009-.373-.01-.572-.01-.198 0-.519.074-.79.371-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#home' },
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Sobre o Médico', href: '#sobre' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato & Agendamento', href: '#agendamento' },
  ];

  const specialtyCards = [
    { 
      icon: Stethoscope, 
      title: "Ortopedia Geral", 
      desc: "Diagnóstico preciso e tratamento clínico para patologias das articulações, dores na coluna, inflamações crônicas, tendinites e desgaste articular com foco em reabilitação conservadora.",
      focus: "Artrose, tendinopatias, osteoporose e dores na coluna.",
      badge: "Adulto"
    },
    { 
      icon: Baby, 
      title: "Ortopedia Pediátrica", 
      desc: "Cuidado especializado para crianças de todas as idades. Acompanhamento lúdico e minucioso do crescimento ósseo saudável, prevenindo deformidades permanentes e corrigindo alterações precoces.",
      focus: "Pé chato, displasia de quadril, escoliose infantil, dor de crescimento.",
      badge: "Infantil & Adolescente"
    },
    { 
      icon: Activity, 
      title: "Medicina Esportiva", 
      desc: "Tratamento de lesões de atletas amadores e profissionais, com protocolo focado no gesto esportivo e restauração segura da biomecânica. Diretamente das quadras para impulsionar sua performance.",
      focus: "Lesões ligamentares, rupturas de menisco, entorses frequentes.",
      badge: "Performance"
    },
    { 
      icon: Bone, 
      title: "Traumatologia", 
      desc: "Atendimento de urgência e acompanhamento completo de fraturas, fissuras e luxações de todas as complexidades. Procedimentos cirúrgicos modernos ou imobilizações seguras com foco em rápida consolidação.",
      focus: "Fraturas, acidentes de impacto, reabilitação imediata.",
      badge: "Urgências"
    }
  ];

  const reviews = [
    {
      name: "Mariana S. Guimarães",
      role: "Mãe do Leonardo (6 anos)",
      rating: 5,
      text: "Super atencioso! Meu filho de 6 anos quebrou o braço brincando e o Dr. Rafael fez todo o atendimento de um jeito incrível. Ele explicou tudo de forma calma, lúdica e muito humana, deixando a gente totalmente tranquila. Nota dez pelo profissionalismo e carinho!",
      date: "Sinop - MT",
      tag: "Ortopedia Infantil"
    },
    {
      name: "Carlos Alberto Rezende",
      role: "Atleta Amador de Tênis",
      rating: 5,
      text: "Excelente ortopedista. Sentia dores horríveis no ombro há meses que me impediam de praticar tênis. O Dr. Rafael montou um plano de tratamento focado na biomecânica e o resultado foi fantástico. Hoje voltei a jogar no mesmo nível de antes.",
      date: "Sinop - MT",
      tag: "Medicina Esportiva"
    },
    {
      name: "Silvana de Fátima Ramos",
      role: "Paciente de Ortopedia Geral",
      rating: 5,
      text: "Um médico que realmente escuta o paciente com empatia. Me explicou de forma muito simples os meus exames de coluna e as opções de tratamento. O consultório do SOT em Sinop é excelente, atendimento pontual e equipe muito educada.",
      date: "Sinop - MT",
      tag: "Coluna e Articulações"
    },
    {
      name: "Rodrigo Almeida Lima",
      role: "Atleta recreativo de Futebol",
      rating: 5,
      text: "Passei por uma cirurgia de reconstrução de ligamento com o Dr. Rafael e o processo todo superou minhas expectativas. A clareza das orientações pós-operatórias e a preocupação do médico com o meu progresso foram fundamentais para minha nova fase esportiva.",
      date: "Sinop - MT",
      tag: "Procedimento Cirúrgico"
    }
  ];

  const handleNextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const handlePrevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const differentials = [
    "Formação especializada em grandes centros médicos nacionais.",
    "Abordagem 100% humanizada dedicada ao alívio seguro da dor.",
    "Médico oficial em torneios de tênis, trazendo experiência aplicada às quadras.",
    "Atendimento completo integrando Ortopedia de Adultos e Ortopedia Pediátrica.",
    "Infraestrutura de ponta no SOT (Serviço de Ortopedia e Traumatologia)."
  ];

  return (
    <div className="min-h-screen bg-creme font-sans text-texto-escuro selection:bg-dourado selection:text-white">
      
      {/* Golden Highlight Top Bar */}
      <div className="fixed top-0 left-0 w-full h-[4px] bg-dourado z-[1100]" />

      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${isScrolled ? 'bg-azul-escuro shadow-lg py-3' : 'bg-azul-escuro/95 backdrop-blur-md py-4 border-b border-white/5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo/Name Area */}
            <a href="#home" className="flex items-center gap-4 group">
              <img 
                src="/Design sem nome (45).png" 
                alt="Dr. Rafael Batalha de Rezende Logo" 
                className="h-[90px] w-auto transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-base sm:text-lg leading-tight tracking-wide group-hover:text-dourado-claro transition-colors">
                  Dr. Rafael Batalha
                </span>
                <span className="text-[10px] sm:text-[11px] text-dourado-claro uppercase tracking-widest font-semibold mt-0.5">
                  Ortopedia & Traumatologia
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[14px] uppercase tracking-wider font-semibold text-white/90 hover:text-dourado-claro transition-colors relative group py-2"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-dourado transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <a
                href={CONTACT_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dourado hover:bg-dourado-claro hover:text-azul-escuro text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold transition-all transform hover:scale-105 hover:shadow-lg flex items-center gap-2 border border-dourado"
              >
                <WhatsappIcon size={16} />
                Agendar Consulta
              </a>
            </nav>

            {/* Hamburger menu button */}
            <button 
              className="lg:hidden p-2 text-white hover:text-dourado transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-azul-escuro overflow-hidden border-t border-white/5"
            >
              <div className="px-4 pt-3 pb-8 space-y-1">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3.5 text-base font-semibold text-white/90 hover:bg-white/5 hover:text-dourado-claro rounded-xl transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 px-4">
                  <a
                    href={CONTACT_WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-dourado text-white py-3.5 rounded-xl font-bold uppercase text-sm tracking-wider shadow-lg hover:bg-dourado-claro transition-colors"
                  >
                    <WhatsappIcon size={18} />
                    Agendar por WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero" style={{ paddingTop: '130px' }}>
        
        {/* Left column: Text / Buttons */}
        <div className="hero-content">
          
          {/* Elegant Badge Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-semibold tracking-wide self-center md:self-start mx-auto md:mx-0"
          >
            <Sparkles size={16} className="text-dourado" />
            <span className="tracking-wider text-[11px] font-bold text-dourado-claro">
              Ortopedista & Traumatologista — Sinop, MT
            </span>
          </motion.div>

          {/* Impactful serif Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hero-title tracking-tight w-full"
          >
            <span className="white-text block">Especialista em Ortopedia que cuida de você</span>
            <span className="gold-text block">e da sua família</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle max-w-2xl w-full"
          >
            Atendimento médico totalmente humanizado e especializado em ortopedia de adultos, pediatria diagnóstica e medicina esportiva em Sinop - MT. Sua recuperação completa e o bem-estar da sua família em primeiro lugar.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col md:flex-row gap-4 pt-4 w-full justify-center md:justify-start items-stretch md:items-center"
          >
            <a 
              href={CONTACT_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full md:w-auto justify-center text-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="#ffffff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.135 1.528 5.885L.057 23.943l6.218-1.433A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.894a9.866 9.866 0 01-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374A9.861 9.861 0 012.106 12C2.106 6.533 6.533 2.106 12 2.106S21.894 6.533 21.894 12 17.467 21.894 12 21.894z"/></svg>
              Agendar Consulta
            </a>
            <a 
              href="#sobre"
              className="btn btn-secondary w-full md:w-auto justify-center text-center"
            >
              Conheça o Dr. Rafael ↓
            </a>
          </motion.div>

          {/* Quick trust metrics */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pt-6 flex flex-wrap gap-x-8 gap-y-3 text-white/65 text-xs sm:text-sm tracking-wider font-semibold justify-center md:justify-start w-full"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-dourado" />
              <span>Atendimento Adulto & Infantil</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-dourado" />
              <span>Especialista SOT Sinop</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-dourado" />
              <span>Ortopedia Esportiva Avançada</span>
            </div>
          </motion.div>

        </div>

        {/* Right column: Photo with premium frame */}
        <div className="hero-image">
          <div className="hero-photo-wrapper">
            <img 
              src="/hero-rafael.jpg" 
              alt="Dr. Rafael Batalha de Rezende - Ortopedista em Sinop MT" 
            />
          </div>
        </div>

      </section>

      {/* DECORATIVE CREME BRIDGE INFO */}
      <div className="bg-creme py-4 border-b border-dourado/10" />

      {/* SPECIALTIES SECTION */}
      <section id="especialidades" className="py-24 bg-creme relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Gold Divider Accent */}
          <div className="flex justify-center mb-4">
            <div className="h-[2px] w-16 bg-dourado" />
          </div>

          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-dourado font-bold uppercase tracking-widest text-xs">Especialidades Médicas</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-azul-principal">Tratamento Focado em Você</h2>
            <p className="text-slate-600 text-base md:text-lg max-w-xl mx-auto">
              Soluções ortopédicas modernas que englobam cuidados regenerativos, terapias preventivas e intervenções com foco na perfeita restauração de movimentos.
            </p>
          </div>

          {/* Specialties Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialtyCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 sm:p-10 rounded-2xl shadow-md border-t-4 border-dourado hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual Accent Badge */}
                <span className="absolute top-4 right-4 bg-creme text-azul-principal text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  {card.badge}
                </span>

                <div className="flex flex-col sm:flex-row items-start gap-6">
                  
                  {/* Golden Accent Icon Container */}
                  <div className="w-14 h-14 bg-creme group-hover:bg-dourado rounded-xl flex items-center justify-center text-dourado group-hover:text-white shrink-0 shadow-sm transition-all duration-300">
                    <card.icon size={28} />
                  </div>

                  {/* Text Container */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold font-serif text-azul-principal group-hover:text-dourado transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {card.desc}
                    </p>
                    <div className="pt-2">
                      <p className="text-xs uppercase tracking-wider text-dourado font-bold mb-1.5">Foco de Atendimento:</p>
                      <p className="text-xs text-slate-500 font-semibold italic">{card.focus}</p>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ABOUT THE PHYSICIAN SECTION */}
      <section id="sobre" className="py-24 bg-white relative overflow-hidden">
        
        {/* Subtle geometric background decoration */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-creme rounded-full blur-[100px] opacity-70 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Column (Photo Container with Gold borders and accents) */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative group w-full max-w-[420px]"
              >
                {/* Double frame in Gold and Blue */}
                <div className="absolute -inset-4 rounded-2xl border-2 border-dourado/30 -rotate-3 transition-transform group-hover:rotate-0 duration-500" />
                <div className="absolute -inset-2 rounded-2xl border-2 border-azul-principal/20 rotate-2 transition-transform group-hover:rotate-0 duration-500" />
                
                {/* Real physician image container representation */}
                <div className="relative aspect-[3/4] bg-creme rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src="/2025-04-04.png" 
                    alt="Dr. Rafael Batalha de Rezende" 
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle Elegant Tag on the Image corner */}
                  <div className="absolute bottom-4 left-4 right-4 bg-azul-escuro/90 backdrop-blur-md p-4 rounded-xl border border-dourado/35 shadow-lg">
                    <p className="text-dourado font-bold font-serif text-sm">Dr. Rafael Batalha de Rezende</p>
                    <p className="text-white/80 text-[11px] uppercase tracking-wider font-semibold mt-1">Ortopedia e Traumatologia</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Text Information Column */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-4">
                <span className="text-dourado font-bold uppercase tracking-widest text-xs block">Sobre o Especialista</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-azul-principal leading-tight">
                  Dedicação constante, saúde em pleno movimento
                </h2>
              </div>

              {/* CRM / RQE Credentials Flag */}
              <div className="inline-flex flex-wrap gap-4 px-5 py-3 bg-creme rounded-xl border-l-[4px] border-dourado text-sm font-semibold text-azul-principal">
                <div>
                  <span className="text-slate-500 font-normal">CRM-MT:</span> <strong className="font-bold text-azul-escuro">Consulte-nos</strong>
                </div>
                <div className="h-4 w-px bg-slate-300 hidden sm:block" />
                <div>
                  <span className="text-slate-500 font-normal">SOT Sinop</span>
                </div>
              </div>

              <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  O <span className="font-bold text-azul-escuro">Dr. Rafael Batalha de Rezende</span> é sinônimo de excelência e comprometimento no tratamento de patologias osteoarticulares na região de Sinop, no Mato Grosso. Com foco em atendimento global, atua com maestria tanto na ortopedia adulta quanto na ortopedia pediátrica especializada.
                </p>
                <p>
                  Como membro atuante do renomado <span className="font-bold text-azul-escuro">SOT (Serviço de Ortopedia e Traumatologia)</span>, sua prática clínica baseia-se na personalização completa de cada caso, integrando avançadas técnicas de diagnóstico e biomecânica do movimento para devolver qualidade de vida e liberdade aos seus pacientes.
                </p>
              </div>

              {/* Differentials checkpoints listed carefully */}
              <div className="space-y-3.5 pt-4">
                <p className="text-xs uppercase tracking-widest text-dourado font-bold">Nossos Diferenciais de Atendimento:</p>
                {differentials.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-creme border border-dourado rounded-full flex items-center justify-center shrink-0 mt-1">
                      <CheckCircle2 size={13} className="text-dourado" />
                    </div>
                    <span className="text-slate-700 text-sm font-semibold">{item}</span>
                  </div>
                ))}
              </div>

              {/* Signature area and logos */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-6 justify-between">
                <div className="flex gap-4 items-center">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-azul-principal text-white flex items-center justify-center font-bold border-2 border-white shadow">
                      R
                    </div>
                    <div className="w-10 h-10 rounded-full bg-dourado text-white flex items-center justify-center font-bold border-2 border-white shadow">
                      B
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-azul-escuro font-serif">Dr. Rafael Batalha de Rezende</h4>
                    <p className="text-xs text-slate-500">Ortopedia Humanizada — Sinop MT</p>
                  </div>
                </div>

                {/* Tournament badge logo if applicable */}
                <div className="h-12 opacity-80 hover:opacity-100 transition-opacity">
                  <img 
                    src="/rafael batalha logo ATP e WTA.png" 
                    alt="Logo ATP e WTA" 
                    className="max-h-full object-contain" 
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PATIENT TESTIMONIALS SECTION (Dark background theme with gold stars) */}
      <section id="depoimentos" className="py-24 bg-azul-escuro text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1B3A7A_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section title header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-dourado uppercase tracking-widest text-xs font-bold block">Depoimentos Reais</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white">O que dizem os nossos pacientes</h2>
            <div className="h-[2px] w-12 bg-dourado mx-auto mt-2" />
          </div>

          {/* Testimonial Active Slider Display */}
          <div className="relative max-w-4xl mx-auto">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/10 shadow-2xl relative"
              >
                {/* Professional Quote icon represent */}
                <div className="absolute top-6 left-6 text-dourado/10 font-serif text-9xl pointer-events-none font-bold leading-none select-none">
                  “
                </div>

                <div className="space-y-6 relative z-10">
                  
                  {/* Rating Stars in Gold */}
                  <div className="flex gap-1 justify-center">
                    {[...Array(reviews[currentReview].rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-dourado text-dourado" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-lg sm:text-xl font-light text-slate-100 text-center leading-relaxed italic px-2 sm:px-6">
                    "{reviews[currentReview].text}"
                  </p>

                  {/* Divider line */}
                  <div className="h-px w-24 bg-dourado/20 mx-auto" />

                  {/* Patient Info */}
                  <div className="text-center space-y-1">
                    <h4 className="text-base sm:text-lg font-bold font-serif text-dourado-claro">
                      {reviews[currentReview].name}
                    </h4>
                    <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">
                      {reviews[currentReview].role}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      📍 {reviews[currentReview].date} • <span className="text-dourado-claro">{reviews[currentReview].tag}</span>
                    </p>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Switcher buttons */}
            <div className="flex justify-center gap-6 mt-8">
              <button
                onClick={handlePrevReview}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-dourado text-white hover:text-dourado transition-all active:scale-95 shadow-md"
                aria-label="Avaliação Anterior"
              >
                <ChevronLeft size={22} />
              </button>
              
              {/* Pagination indicators dots */}
              <div className="flex items-center gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentReview(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentReview ? 'bg-dourado w-6' : 'bg-white/20'}`}
                    aria-label={`Ir para avaliação ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextReview}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-dourado text-white hover:text-dourado transition-all active:scale-95 shadow-md"
                aria-label="Próxima Avaliação"
              >
                <ChevronRight size={22} />
              </button>
            </div>

          </div>

          {/* SOT Clinicas Badge */}
          <div className="mt-16 text-center">
            <span className="text-xs text-slate-400 uppercase tracking-widest block mb-4">Reconhecido pela comunidade de Sinop-MT</span>
            <div className="inline-flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/5">
              <Award size={18} className="text-dourado" />
              <span className="text-slate-200 text-sm font-semibold">Consulte avaliações confirmadas e agende conosco com total segurança</span>
            </div>
          </div>

        </div>
      </section>

      {/* APPOINTMENT BOOKING SECTION (Highly prominent Golden highlight section) */}
      <section id="agendamento" className="py-24 bg-dourado relative overflow-hidden">
        
        {/* Abstract shapes for visual interest */}
        <div className="absolute left-0 bottom-0 top-0 w-1/3 bg-black/5 opacity-5 -skew-x-12 -z-10" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          
          <div className="space-y-8 max-w-3xl mx-auto">
            
            {/* Call title */}
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-full mb-2">
              <Phone size={30} className="text-white" />
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-white leading-tight">
              Pronto para recuperar sua mobilidade e viver sem dor?
            </h2>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light">
              Não permita que as limitações ortopédicas ou dores musculares afastem você do seu dia a dia, dos seus esportes ou da qualidade de vida em família. Agende agora sua consulta lúdica ou check-up geral no SOT em Sinop - MT de forma simples e rápida através do nosso WhatsApp oficial.
            </p>

            {/* Main Interactive Button Area */}
            <div className="pt-6 space-y-4">
              <a 
                href={CONTACT_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 sm:gap-3.5 bg-azul-escuro hover:bg-azul-principal text-white px-7 py-4 sm:px-12 sm:py-5.5 rounded-2xl text-base sm:text-xl font-bold tracking-wider uppercase transition-all shadow-2xl hover:scale-[1.03] duration-300 animate-gold-pulse"
              >
                <WhatsappIcon className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                Agendar pelo WhatsApp
              </a>

              <p className="text-indigo-950 font-semibold uppercase tracking-wider text-xs">
                Recepção Ativa • Toque para iniciar a conversa imediatamente
              </p>
            </div>

            {/* Unit Info Flags */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12 text-azul-escuro">
              
              <div className="bg-white/95 backdrop-blur shadow-md p-5 rounded-xl border border-dourado-claro/40 flex items-start gap-4 text-left">
                <MapPin size={24} className="text-dourado shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-azul-principal uppercase tracking-wider">Endereço Atendimento</h4>
                  <p className="text-xs text-slate-600 mt-1">Av. das Itaúbas, 1879 - Jardim Paraíso, Sinop - MT (Serviço de Ortopedia e Traumatologia - SOT)</p>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur shadow-md p-5 rounded-xl border border-dourado-claro/40 flex items-start gap-4 text-left">
                <Clock size={24} className="text-dourado shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-azul-principal uppercase tracking-wider">Horários Ativa</h4>
                  <p className="text-xs text-slate-600 mt-1">Sexta a Segunda: Recepção e atendimento em Sinop com agendamento facilitado.</p>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur shadow-md p-5 rounded-xl border border-dourado-claro/40 flex items-start gap-4 text-left sm:col-span-2 lg:col-span-1">
                <ShieldCheck size={24} className="text-dourado shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-azul-principal uppercase tracking-wider">Atendimento Seguro</h4>
                  <p className="text-xs text-slate-600 mt-1">Controle sanitário rígido, consultório acolhedor infantil e estacionamento facilitado.</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-azul-escuro text-white/70 py-16 border-t-2 border-dourado/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            
            {/* Visual Brand Block */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-4">
                <img 
                  src="/Design sem nome (45).png" 
                  alt="Dr. Rafael Batalha Logo" 
                  className="h-[60px] w-auto" 
                />
                <div className="flex flex-col">
                  <h4 className="font-bold font-serif text-white text-lg tracking-wide">Dr. Rafael Batalha</h4>
                  <p className="text-[10px] text-dourado uppercase tracking-widest font-bold">Ortopedia & Traumatologia</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Recuperando a mobilidade de adultos e crianças em Sinop-MT, com tratamentos individualizados de alta técnica e calor humano constante.
              </p>
              
              {/* Social links handles */}
              <div className="flex gap-4">
                <a 
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-dourado text-white transition-colors border border-white/10"
                  aria-label="Visite nosso perfil no Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href={CONTACT_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-dourado text-white transition-colors border border-white/10"
                  aria-label="Fale conosco no WhatsApp"
                >
                  <WhatsappIcon size={20} />
                </a>
              </div>
            </div>

            {/* Navigation Quick Links Block */}
            <div className="lg:col-span-3 space-y-6">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs font-serif border-b border-white/10 pb-2">
                Navegação
              </h4>
              <ul className="space-y-3.5">
                {menuItems.map(item => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-slate-300 hover:text-dourado transition-colors flex items-center gap-2">
                      <ChevronRight size={12} className="text-dourado" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOT Sinop Address Block */}
            <div className="lg:col-span-5 space-y-6">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs font-serif border-b border-white/10 pb-2">
                Unidade SOT - Sinop, MT
              </h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300">
                  <MapPin className="text-dourado shrink-0 mt-0.5" size={18} />
                  <span>Av. das Itaúbas, 1879 - Jardim Paraíso, Sinop - MT, 78556-138 (Serviço de Ortopedia e Traumatologia - SOT)</span>
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <Phone className="text-dourado shrink-0 mt-0.5" size={18} />
                  <span>Contato Técnico & Recepção: via WhatsApp</span>
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <Clock className="text-dourado shrink-0 mt-0.5" size={18} />
                  <span>Atendimento com agendamento prévio facilitado.</span>
                </li>
              </ul>

              {/* CRM note */}
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 text-[11px] text-slate-300">
                ⚠️ <strong className="text-white">Ortopedia e Traumatologia Geral e Infantil</strong> • Conteúdo informativo sob fiscalização ética do CRM correspondente.
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-center gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Dr. Rafael Batalha de Rezende | Ortopedista e Traumatologista. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              <span>Sinop - Mato Grosso</span>
              <span>•</span>
              <span className="text-dourado">Sua saúde em constante movimento</span>
            </div>
          </div>

        </div>
      </footer>

      {/* FIXED PLATINUM GOLD DRIVEN FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href={CONTACT_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-[#1EBE5D] transition-all duration-300 transform hover:scale-110 active:scale-95 animate-green-pulse group"
          title="Fale direto pelo WhatsApp"
          aria-label="Fale direto pelo WhatsApp"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="w-8 h-8 transition-transform group-hover:rotate-12 text-white"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67-.148-.197 0-.394.048-.569.148-.175.1-.67.495-.818.667-.148.172-.296.198-.593.049-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.672-1.62-.922-2.22-.242-.584-.487-.504-.67-.514-.174-.009-.373-.01-.572-.01-.198 0-.519.074-.79.371-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>

    </div>
  );
}
