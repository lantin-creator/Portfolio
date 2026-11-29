import StekComponent from "./StekComponent"

const Stek = () => {
    return(
        <div className = "stekconteiner">
            <StekComponent className = {["MainSkill1", "MainSkill2", "MainSkill3"]} StekClass="Mainstek" NameStek="Основной стек" StekTextClass="Mainstektext"
        TetxStek="JavaScript, React, TypeScript. Компоненты и хуки, формы, маршрутизация, работа с API и состоянием приложения. VPN написан на TypeScript целиком, Pizzeria — на JavaScript." />
        <StekComponent className = {["SecondarySkill1", "SecondarySkill2", "SecondarySkill3"]} StekClass="Secondarystek" NameStek="Бэкенд и инструменты" StekTextClass="Secondarystektext"
        TetxStek="Node.js, Express, PostgreSQL, Prisma, Supabase. REST API с JWT-авторизацией, валидация Zod, транзакции и SQL-функции в БД, работа с балансом и заказами. Git, GitHub, Vite, npm." />
        </ div>
    )
}

export default Stek