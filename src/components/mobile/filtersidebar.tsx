"use client";

import * as React from "react";
import { SidebarGroupContent } from "@/components/ui/sidebar";
import { Credit } from "../../../types/interface";

export default function FiltersSidebar({ credits }: { credits: Credit[] }) {
    const [filterNextMonth, setFilterNextMonth] = React.useState(false);
    const [filterNextQuincena, setFilterNextQuincena] = React.useState(false);
    const [filterNext15Days, setFilterNext15Days] = React.useState(false);
    const [filterNext6Days, setFilterNext6Days] = React.useState(false);
    const [filterTomorrow, setFilterTomorrow] = React.useState(false);
    const [filterToday, setFilterToday] = React.useState(false);
  
    const filteredCredits = React.useMemo(() => {
      return credits
        .filter((credit) => {
          const today = new Date();
          let paymentDays = [
            credit.first_date_payment,
            credit.second_date_payment,
          ].map((date) => {
            if (!date) return 0;
            const paymentDate = new Date(date);
            return Math.ceil(
              (paymentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
            );
          });
  
          if (filterToday && !paymentDays.some((days) => days === 0))
            return false;
          if (filterTomorrow && !paymentDays.some((days) => days === 1))
            return false;
          if (
            filterNext6Days &&
            !paymentDays.some((days) => days >= 4 && days <= 6)
          )
            return false;
          if (
            filterNext15Days &&
            !paymentDays.some((days) => days >= 7 && days <= 15)
          )
            return false;
          if (
            filterNextQuincena &&
            !paymentDays.some((days) => days >= 14 && days <= 21)
          )
            return false;
          if (filterNextMonth && !paymentDays.some((days) => days > 30))
            return false;
  
          return true;
        })
        .sort((a, b) =>
          (a.user.label?.name || "").localeCompare(b.user.label?.name || "")
        );
    }, [
      credits,
      filterNextMonth,
      filterNextQuincena,
      filterNext15Days,
      filterNext6Days,
      filterTomorrow,
      filterToday,
    ]);
  
    return (
      <SidebarGroupContent className="overflow-y-auto max-h-[calc(100vh-120px)]">
        <div className="grid grid-cols-2 gap-4 p-4 border-b">
          {/* <label className="flex items-center gap-2">
            <input type="checkbox" onChange={(e) => setFilterNextMonth(e.target.checked)} />
            <span>Siguiente Mes</span>
          </label> */}
          {/* <label className="flex items-center gap-2">
            <input type="checkbox" onChange={(e) => setFilterNextQuincena(e.target.checked)} />
            <span>Siguiente Quincena</span>
          </label> */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              onChange={(e) => setFilterNext15Days(e.target.checked)}
            />
            <span>Pronto (15 días)</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              onChange={(e) => setFilterNext6Days(e.target.checked)}
            />
            <span>4-6 Días</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              onChange={(e) => setFilterTomorrow(e.target.checked)}
            />
            <span>Mañana</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              onChange={(e) => setFilterToday(e.target.checked)}
            />
            <span>Hoy</span>
          </label>
        </div>
  
        {filteredCredits.map((credit) => (
          <div key={credit.uid} className="border-b p-4 text-sm">
            <h3 className="font-bold text-base">
              {credit.user.first_name} {credit.user.last_name}
            </h3>
            <p>
              <strong>Label:</strong>{" "}
              {credit.user.label?.name ?? "Crédito Personal"}
            </p>
            <p>
              <strong>Fecha del crédito:</strong>{" "}
              {new Date(credit.created_at).toLocaleDateString()}
            </p>
            <p>
              <strong>Valor total:</strong> ${parseFloat(credit.price).toFixed(2)}
            </p>
            <p>
              <strong>Pendiente:</strong> $
              {parseFloat(credit.pending_amount).toFixed(2)}
            </p>
            <p>
              <strong>Estado:</strong> {credit.state}
            </p>
            <p>
              <strong>Morosidad:</strong>{" "}
              {credit.morosidad_level.replaceAll("_", " ")}
            </p>
          </div>
        ))}
      </SidebarGroupContent>
    );
  }