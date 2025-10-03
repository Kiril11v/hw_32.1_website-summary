import React from "react";
import { Box, Link, Stack } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";

const contacts = [
  { label: "Email", value: "example@mail.com", href: "mailto:example@mail.com" },
  { label: "GitHub", value: "github.com/username", href: "https://github.com/username" },
  { label: "LinkedIn", value: "linkedin.com/in/username", href: "https://linkedin.com/in/username" },
  { label: "Телефон", value: "+380 00 000 0000", href: "tel:+380000000000" },
];

export default function FooterContacts() {
  const { theme } = useTheme();

  // Используем getThemeClass для цвета ссылок
  const getThemeClass = (lightClass, darkClass) =>
    theme === "light" ? lightClass : darkClass;

  const linkColor = getThemeClass("#000", "#fff");

  return (
    <Box sx={{ width: "100%", py: 3, px: 3 }}>
      <Stack
        direction="column"       // вертикальная колонка
        alignItems="flex-start"    // прижимаем элементы справа
        spacing={1}              // расстояние между ссылками
      >
        <h3>Contacts:</h3>
        {contacts.map((contact, index) => (
          <Link
            key={index}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: linkColor, textDecoration: "none", fontWeight: 500 }}
          >
            {contact.label}: {contact.value}
          </Link>
        ))}
      </Stack>
    </Box>
  );
}
