import { MainLayout } from "@/components/layout/MainLayout";
import { MembershipTiers } from "@/components/MembershipTiers";
import { AccessForm } from "@/components/AccessForm";

const Membership = () => {
  return (
    <MainLayout showParticles>
      <MembershipTiers />
      <AccessForm />
    </MainLayout>
  );
};

export default Membership;
