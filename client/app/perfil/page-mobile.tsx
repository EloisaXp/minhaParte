"use client";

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

export default function PerfilMobile() {
  return (
    <div className="min-h-screen w-full bg-[#F8F3FB] px-5 py-6">
      {/* HEADER */}
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <img src={ICONS.widgets} alt="Widgets" className="w-6 h-6" />
          <span className="text-[20px] font-semibold text-[#6B217E]">AURORA</span>
        </div>

        <div className="flex items-center gap-4">
          {/* 👇 AQUI: rota corrigida para /meusProjetos */}
          <img
            src={ICONS.back}
            alt="Voltar"
            className="w-5 h-5 opacity-80 cursor-pointer hover:opacity-100 transition"
            onClick={() => (window.location.href = "/meusProjetos")}
          />
          <img src={ICONS.bell} alt="Notificações" className="w-5 h-5 opacity-80" />
          <img src={ICONS.user} alt="Usuário" className="w-8 h-8 rounded-full" />
        </div>
      </header>

      {/* CARD DE PERFIL */}
      <section className="bg-white rounded-[28px] ring-1 ring-black/5 p-5 shadow-sm">
        {/* FOTO E DADOS */}
        <div className="flex flex-col items-center text-center mb-6">
          <img
            src={ICONS.user}
            alt="Usuário"
            className="w-24 h-24 rounded-full border-2 border-[#9B4ACB] mb-3"
          />
          <h2 className="text-[20px] font-semibold text-[#383838]">Prof. Sílvia Andrade</h2>
          <p className="text-sm text-[#6B217E] font-medium">
            Engenharia de Software | PUC Campinas
          </p>
          <p className="text-xs text-[#383838] italic mt-1">“Aprender é reinventar o mundo.”</p>
        </div>

        {/* BOTÃO EDITAR PERFIL */}
        <button
          onClick={() => (window.location.href = "/editarPerfil")}
          className="flex items-center justify-center gap-2 w-full py-2 rounded-full text-white font-medium mb-6"
          style={{ background: "linear-gradient(90deg, #6B217E, #9B4ACB)" }}
        >
          <img src={ICONS.edit} alt="editar" className="w-4 h-4" />
          Editar perfil
        </button>

        {/* INFORMAÇÕES PESSOAIS */}
        <div className="grid grid-cols-1 gap-3 mb-8">
          {[
            { label: "E-mail", value: "silvia@puc-campinas.edu.br" },
            { label: "Telefone", value: "(19) 99876-3210" },
            { label: "Instituição", value: "PUC Campinas" },
            { label: "Cargo", value: "Professora de Projeto Integrador" },
          ].map((info, i) => (
            <div key={i} className="p-4 bg-white rounded-lg ring-1 ring-gray-200 shadow-sm">
              <span className="block text-xs text-[#6B217E] font-semibold mb-1">
                {info.label}
              </span>
              <p className="text-sm text-[#383838]">{info.value}</p>
            </div>
          ))}
        </div>

        {/* HABILIDADES */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-[#383838] mb-3">
            Habilidades e Interesses
          </h3>
          <div className="flex flex-wrap gap-2">
            {["Frontend", "React", "UX Design", "Banco de Dados", "Mentoria", "Educação"].map(
              (tag, i) => (
                <span
                  key={i}
                  className="bg-white text-[#6B217E] text-sm font-medium px-4 py-1.5 rounded-full ring-1 ring-[#E5D6F0]"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* ATIVIDADES RECENTES */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-[#383838] mb-3">
            Atividades Recentes
          </h3>
          <ul className="flex flex-col gap-3">
            <li className="bg-white rounded-lg p-3 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
              ✅ Publicou o <strong>Projeto Integrador 6</strong> — Ontem
            </li>
            <li className="bg-white rounded-lg p-3 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
              💬 Comentou na atividade de <strong>Grupo 5 - PI4</strong> — 2 dias atrás
            </li>
            <li className="bg-white rounded-lg p-3 ring-1 ring-gray-200 shadow-sm text-sm text-[#383838]">
              📅 Atualizou o <strong>Horário de Atendimento</strong> — 5 dias atrás
            </li>
          </ul>
        </div>

        {/* PRIVACIDADE E PREFERÊNCIAS */}
        <section>
          <h3 className="text-lg font-semibold text-[#383838] mb-4">
            Privacidade e Preferências
          </h3>
          <div className="flex flex-col gap-4">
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
    </div>
  );
}