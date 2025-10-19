// components/PowerBIReport.jsx
import React from "react";
import { PowerBIEmbed } from "powerbi-client-react";
import { models } from "powerbi-client";

const PowerBIReport = ({ accessToken, embedUrl, reportId }) => {
  return (
    <PowerBIEmbed
      embedConfig={{
        type: "report",
        id: reportId,
        embedUrl: embedUrl,
        accessToken: accessToken,
        tokenType: models.TokenType.Aad,
        settings: {
          panes: {
            filters: {
              visible: false,
            },
            pageNavigation: {
              visible: true,
            },
          },
          navContentPaneEnabled: true,
        },
      }}
      eventHandlers={
        new Map([
          ["loaded", () => console.log("Reporte cargado")],
          ["rendered", () => console.log("Reporte renderizado")],
          ["error", (event) => console.error("Error Power BI:", event.detail)],
        ])
      }
      cssClassName={"powerbi-embed-container"}
      getEmbeddedComponent={(embeddedReport) => {
        console.log("Reporte embebido:", embeddedReport);
      }}
    />
  );
};

export default PowerBIReport;
