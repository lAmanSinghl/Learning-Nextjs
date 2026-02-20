import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { slug } = await params; // 👈 unwrap the Promise

  const languages = ["python", "javascript", "java", "cpp", "cs"];

  if (!languages.includes(slug)) {
    return <div>{slug}: Not Found</div>;
  }

  return <div>My Post: {slug}</div>;
}
