import { Box } from "@mui/material";
import { ResponsiveComponent } from "../ResponsiveComponent";
import { DesktopPricingSection } from "./DesktopPricingSection";
import { MobilePricingSection } from "./MobilePricingSection";
import { hotmartMonthlyLink } from "@/utils/utils";

export interface IPricingSectionProps {}

export const PricingSection = () => {
  return (
    <Box id="planos">
      <ResponsiveComponent
        xs={<MobilePricingSection />}
        md={<DesktopPricingSection />}
      />
    </Box>
  );
};

export interface IPlan {
  name: string;
  price: number;
  oldPrice?: number;
  period: string;
  includedFeatures: string[];
  notIncludedFeatures: string[];
  hideTaxesText?: boolean;
  link: string;
  buttonSubtitle?: string;
  buttonText: string;
  blurPrice?: boolean;
}

const planoMensal: IPlan = {
  name: "Mensal",
  price: 69,
  oldPrice: 97,
  period: "mês",
  includedFeatures: [
    "Todos os cursos disponíveis",
    "Materiais complementares",
    "Acesso Online e Imediato",
    "Módulos novos a cada 3 meses",
    "Grupo no Whats para infos",
  ],
  notIncludedFeatures: [
    "Orientações teológicas",
    "Avaliações periódicas",
    "Sorteios de livros",
  ],
  link: hotmartMonthlyLink,
  buttonText: "ASSINAR",
  hideTaxesText: true,
};

export const plansData: IPlan[] = [planoMensal];
