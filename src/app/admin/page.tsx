import { Container } from "@/components/site/container";
import { AdminPageContent } from "@/components/site/admin-page-content";

export default function AdminPage() {
  return (
    <Container className="py-16 sm:py-20">
      <AdminPageContent />
    </Container>
  );
}
