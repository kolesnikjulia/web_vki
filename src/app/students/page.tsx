import Students from "@/components/Students/Students";
import Page from "@/components/layout/Page/Page";
import { type Metadata } from "next/types";

export const metadata: Metadata = {
  title: "Списки студентов ВКИ НГУ",
  description:
    "Шаблон для веб-разработки с использованием Next.js, React Hook Form, Yup, SCSS, Eslint, TanStack Query (React Query)",
};

const StudentsPage = (): React.ReactNode => (
  <Page>
    <h1>Списки студентов</h1>
    <Students />
  </Page>
);

export default StudentsPage;
