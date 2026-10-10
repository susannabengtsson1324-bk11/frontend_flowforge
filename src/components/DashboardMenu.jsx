import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
} from "./UI/Menu";

const TRIGGER_STYLE = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "44px",
  minHeight: "44px",
  padding: "0 10px",
  color: "#fff",
  background: "transparent",
  border: "0.5px solid rgba(245, 245, 240, 0.6)",
  borderRadius: "4px",
  fontSize: "0.75rem",
  fontWeight: "bold",
  whiteSpace: "nowrap",
  cursor: "pointer",
};

export default function DashboardMenu({ loan }) {
  const [openAccordion, setOpenAccordion] = useState("");

  return (
    <Menu
      trigger={
        <button
          type="button"
          className="utility-action-button inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-xs font-bold text-white"
          style={TRIGGER_STYLE}
        >
          Menu
        </button>
      }
    >
      <MenuGroup title="Dashboard">
        <MenuItem id="duplicate" title="Overview of all saved financial models">
          Scenario Dashboard
        </MenuItem>
        <MenuItem id="edit" title="Analyze loan payoffs & comfort thresholds">
          Loan Calculations
        </MenuItem>
        <MenuItem id="delete" title="Model long-term savings & lost interest">
          Saving Projects
        </MenuItem>
      </MenuGroup>

      <MenuDivider />

      <MenuGroup
        title="Portfolio"
        tooltip="Summary of active financial scenarios"
      >
        <MenuItem id="customer" title="Live exchange rate & gold pricing">
          Monitor Market Rates
        </MenuItem>
        <MenuItem
          id="subscription"
          title="Overlay financial models side-by-side"
        >
          Scenario Comparison
        </MenuItem>
        <MenuItem id="account" title="View previous scenarios & changes">
          Scenario History
        </MenuItem>
      </MenuGroup>

      <MenuDivider />

      <Accordion
        type="single"
        collapsible
        value={openAccordion}
        onValueChange={setOpenAccordion}
      >
        <AccordionItem value="principal">
          <AccordionTrigger>Principal</AccordionTrigger>
          <AccordionContent>
            Initial loan amount: ${loan.principal.toLocaleString()}.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="interest">
          <AccordionTrigger>Interest</AccordionTrigger>
          <AccordionContent>
            Annual interest rate: {(loan.annualRate * 100).toFixed(2)}%.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="balance" style={{ borderBottom: 0 }}>
          <AccordionTrigger>Remaining balance</AccordionTrigger>
          <AccordionContent>
            View the amortization chart below to see how the balance changes
            over the loan term.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Menu>
  );
}
