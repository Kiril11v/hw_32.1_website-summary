import React from "react";
import { Container, Typography, Card, CardContent, Chip, Stack } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";

const skills = ["React", "Redux-Saga", "JavaScript", "Node.js", "GraphQL", "Docker"];

export default function MainPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const cardStyle = {
    mb: 3,
    boxShadow: 3,
    borderRadius: 2,
    bgcolor: "transparent", // убрали фон
    color: isLight ? "text.primary" : "grey.100",
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      {/* Заголовок */}
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: isLight ? "text.primary" : "grey.100" }}
      >
        Моє резюме
      </Typography>

      {/* Про мене */}
      <Card sx={cardStyle}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Про мене
          </Typography>
          <Typography variant="body1">
            Я frontend-розробник з досвідом роботи у React, Redux-Saga та сучасному стеку.  
            Вмію проєктувати архітектуру застосунків, оптимізувати продуктивність  
            та створювати сучасний UI за допомогою MUI і Bootstrap.
          </Typography>
        </CardContent>
      </Card>

      {/* Навички */}
      <Card sx={cardStyle}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Навички
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {skills.map((skill, index) => (
              <Chip key={index} label={skill} color="primary" sx={{ mb: 1 }} />
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
