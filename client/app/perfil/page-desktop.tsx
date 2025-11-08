"use client";

import Link from "next/link";

const ICONS = {
  logo: "/logo_original.png",
  home: "/icons/home.svg",
  ellipse: "/icons/ellipse.svg",
  forYou: "/icons/for-you.svg",
  back: "/icons/back.svg",
  widgets: "/icons/widgets.svg",
  bell: "/icons/bell.svg",
  user: "/icons/user.svg",
  edit: "/icons/plus.svg",
};

export default function PerfilCompleto() {
  return (
    <div className="min-h-screen w-full flex bg-[#F8F3FB]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 bottom-0 w-[80px] bg-[#F8F3FB] flex flex-col items-center justify-center py-8 gap-10">
        <div className="w-[65px] h-[65px] rounded-full overflow-hidden mb-10">
          <img src={ICONS.logo} alt="Aurora" className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col items-center gap-8 justify-center flex-1">
          <img src={ICONS.home} alt="Home" className="w-6 h-6 opacity-70 hover:opacity-100 transition" />
          <img src={ICONS.ellipse} alt="Ellipse" className="w-6 h-6 opacity-70 hover:opacity-100 transition" />
          <img src={ICONS.forYou} alt="For You" className="w-6 h-6 opacity-70 hover:opacity-100 transition" />
        </div>

        <div>
          <Link href="/meusProjetos">
            <img
              src={ICONS.back}
              alt="Voltar"
              className="w-6 h-6 opacity-70 hover:opacity-100 transition cursor-pointer"
            />
          </Link>
        </div>
      </aside>

      {/* CONTEÚDO */}
      <main className="flex-1 md:ml-[100px] px-8 py-8">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-8 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2">
            <img src={ICONS.widgets} alt="Widgets" className="w-6 h-6" />
            <span className="text-[22px] font-semibold text-[#6B217E]">AURORA</span>
          </div>

          <div className="flex items-center gap-4">
            <img src={ICONS.bell} alt="Notificações" className="w-6 h-6 opacity-80" />
            <img src={ICONS.user} alt="Usuário" className="w-9 h-9 rounded-full" />
          </div>
        </header>

        {/* CARD DE PERFIL */}
        <section className="max-w-[1200px] mx-auto bg-white rounded-[28px] ring-1 ring-black/5 p-8 shadow-sm">
          {/* FOTO E DADOS PRINCIPAIS */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <img src={ICONS.user} alt="Usuário" className="w-20 h-20 rounded-full border-2 border-[#9B4ACB]" />
              <div>
                <h2 className="text-[22px] font-semibold text-[#383838]">Prof. Sílvia Andrade</h2>
                <p className="text-sm text-[#6B217E] font-medium">Engenharia de Software | PUC Campinas</p>
                <p className="text-sm text-[#383838] italic">“Aprender é reinventar o mundo.”</p>
              </div>
            </div>
            <Link
              href="/editarPerfil"
              className="flex items-center gap-2 px-5 py-2 rounded-full text-white font-medium"
              style={{ background: "linear-gradient(90deg, #6B217E, #9B4ACB)" }}
            >
              <img src={ICONS.edit} alt="editar" className="w-4 h-4" />
              Editar perfil
            </Link>
          </div>

          {/* INFORMAÇÕES PESSOAIS */}
          <div className="grid grid-cols-2 gap-5 mb-10">
            <div className="p-4 bg-white rounded-lg ring-1 ring-gray-200 shadow-sm">
              <span className="block text-xs text-[#6B217E] font-semibold mb-1">E-mail</span>
              <p className="text-sm text-[#383838]">silvia@puc-campinas.edu.br</p>
            </div>
            <div className="p-4 bg-white rounded-lg ring-1 ring-gray-200 shadow-sm">
              <span className="block text-xs text-[#6B217E] font-semibold mb-1">Telefone</span>
              <p className="text-sm text-[#383838]">(19) 99876-3210</p>
            </div>
            <div className="p-4 bg-white rounded-lg ring-1 ring-gray-200 shadow-sm">
              <span className="block text-xs text-[#6B217E] font-semibold mb-1">Instituição</span>
              <p className="text-sm text-[#383838]">PUC Campinas</p>
            </div>
            <div className="p-4 bg-white rounded-lg ring-1 ring-gray-200 shadow-sm">
              <span className="block text-xs text-[#6B217E] font-semibold mb-1">Cargo</span>
              <p className="text-sm text-[#383838]">Professora de Projeto Integrador</p>
            </div>
          </div>

          {/* HABILIDADES */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-[#383838] mb-3">Habilidades e Interesses</h3>
            <div className="flex flex-wrap gap-2">
              {["Frontend", "React", "UX Design", "Banco de Dados", "Mentoria", "Educação"].map((tag, i) => (
                <span
                  key={i}
                  className="bg-white text-[#6B217E] text-sm font-medium px-4 py-1.5 rounded-full ring-1 ring-[#E5D6F0]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ATIVIDADES RECENTES */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-[#383838] mb-3">Atividades Recentes</h3>
            <ul className="flex flex-col gap-3">
              <li className="bg-white rounded-lg p-4 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
                ✅ Publicou o <strong>Projeto Integrador 6</strong> — Ontem
              </li>
              <li className="bg-white rounded-lg p-4 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
                💬 Comentou na atividade de <strong>Grupo 5 - PI4</strong> — 2 dias atrás
              </li>
              <li className="bg-white rounded-lg p-4 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
                📅 Atualizou o <strong>Horário de Atendimento</strong> — 5 dias atrás
              </li>
            </ul>
          </div>

          {/* PRIVACIDADE E PREFERÊNCIAS */}
          <section>
            <h3 className="text-lg font-semibold text-[#383838] mb-4">Privacidade e Preferências</h3>
            <div className="flex flex-col gap-5">
              {[
                "Mostrar telefone para alunos",
                "Permitir mensagens externas",
                "Modo escuro automático",
                "Receber notificações por e-mail",
              ].map((label, i) => (
                <label key={i} className="flex items-center justify-between cursor-pointer">
                  <span className="text-[#383838] text-sm font-medium">{label}</span>
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-10 h-6 bg-gray-300 rounded-full peer-checked:bg-[#6B217E] relative transition">
                    <span className="absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full peer-checked:translate-x-4 transition"></span>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}