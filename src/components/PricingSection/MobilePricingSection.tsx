import { Box, Container, Stack, Typography } from "@mui/material";
import { plansData } from "./PricingSection";
import { PricingCard } from "./PricingCard/PricingCard";
import { MobileSatisfactionCard } from "../SatisfactionCard/MobileSatisfactionCard";
import { AccessCard } from "../AccessCard/AccessCard";
import { Animate } from "../Animate";

export interface IMobilePricingSectionProps {}

export const MobilePricingSection = (props: IMobilePricingSectionProps) => {
  return (
    <Box>
      <Box sx={{ backgroundColor: "black", pt: 10, pb: 15 }}>
        <Container>
          <Stack gap={4}>
            <Typography variant="h2" color="white" textAlign="center">
              Plano mensal
            </Typography>

            <Animate
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-35%" }}
              transition={{ duration: 1 }}
            >
              {plansData.map((plan) => (
                <Box
                  key={plan.name}
                  sx={{ maxWidth: "26rem", mx: "auto" }}
                >
                  <PricingCard plan={plan} />
                </Box>
              ))}
            </Animate>
          </Stack>
        </Container>
      </Box>

      <Stack gap={4}>
        <MobileSatisfactionCard />

        <AccessCard />
      </Stack>
    </Box>
  );
};
