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
} from "./ui/menu.jsx";

export default function DashboardMenu({ loan }) {
  const [openAccordion, setOpenAccordion] = useState("");

  return (
    <Menu
      trigger={
        <button
          type="button"
          className="utility-action-button dashboard-menu__trigger"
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

        <AccordionItem value="balance" className="dashboard-menu__last-item">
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
