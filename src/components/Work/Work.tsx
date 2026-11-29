import WorkComponent from "./WorkComponent";
import { FOTO_PIZZERIA, FOTO_VPN } from "../hooks/config/carousels";
import "./work.css"

const Work = () => {
  return (
    <div className="Workconteiner">
      <WorkComponent
        nameClass="Work1"
        name="Пиццерия"
        textClass="Pizzeriatext"
        text={`Fullstack-сайт пиццерии: вход через Supabase, личный кабинет, меню из БД, серверная корзина, кошелёк, промокоды и повтор последнего заказа.
Заказ оформляется одной транзакцией в PostgreSQL, данные защищены политиками RLS.
React, Express, Prisma, Supabase.
Код и документация на GitHub.`}
        href="https://github.com/lantin-creator/Pizzeria"
        photos={FOTO_PIZZERIA}
      />

      <WorkComponent
        nameClass="Work2"
        name="RVPN"
        textClass="Pizzeriatext"
        text={`Fullstack-сервис VPN-подписок (демо): регистрация и вход на JWT, личный кабинет, баланс, резервирование и оплата тарифов, VPN-ключи.
Пополнение защищено idempotency-ключом, оплата выполняется в транзакциях БД.
React, TypeScript, Express, Prisma, PostgreSQL.
Код и документация на GitHub.`}
        href="https://github.com/lantin-creator/VPN"
        photos={FOTO_VPN}
      />
    </div>
  );
};

export default Work;