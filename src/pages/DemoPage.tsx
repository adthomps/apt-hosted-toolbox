import React from "react";
import { useParams } from "react-router-dom";
import { methodData } from "@/data";
import MethodTopNav from "@/components/MethodTopNav";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, ExternalLink } from "lucide-react";

const DemoPage: React.FC = () => {
  const { methodId } = useParams<{ methodId: string }>();

  // Only render if methodId is valid and exists in methodData
  if (!methodId || !methodData[methodId]) return null;
  const data = methodData[methodId];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <MethodTopNav activeTab="demo" />
        {/* Title, Badge, Tags, Description */}
        <div className="space-y-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold">{data.name} Demo</h1>
            <Badge
              variant="outline"
              className="gap-1 bg-gray-500/10 text-gray-600 border-gray-500/30"
            >
              Demo
            </Badge>
          </div>
          <p className="text-muted-foreground max-w-2xl">{data.description}</p>
          {data.tags && (
            <div className="flex gap-2 pt-2">
              {data.tags.map((tag: string) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          {/* Demo & Sandbox info card */}
          <div className="w-full mt-4">
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <PlayCircle className="h-6 w-6 text-blue-500 mt-1" />
              <div>
                <div className="font-semibold text-base text-foreground">
                  Demo & Sandbox
                </div>
                <div className="text-muted-foreground text-base">
                  Try out demo products in a safe sandbox environment. No real
                  transactions are processed.
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Simple Checkout Demo Section */}
        {methodId === "simpleCheckout" && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Simple Checkout Demo Card */}
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                Simple Checkout Demo - Product
              </div>
              <div className="text-muted-foreground text-sm mb-2">
                Demo of the Simple Checkout hosted payment form for a product, allowing customers to pay for products or services with a single click.
              </div>
              <form
                name="PrePage"
                method="post"
                action="https://scotest.Authorize.net/payment/CatalogPayment.aspx"
                target="_blank"
                style={{ display: "inline-block" }}
              >
                <input type="hidden" name="LinkId" value="a6247877-00b6-4ea6-b5a6-028025000d15" />
                <button
                  type="submit"
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
                </button>
              </form>
            </div>
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                Simple Checkout Demo - VAP
              </div>
              <div className="text-muted-foreground text-sm mb-2">
                Demo of the Simple Checkout hosted payment form, allowing customers to pay for products or services with a single click.
              </div>
              <form
                name="PrePage"
                method="post"
                action="https://scotest.Authorize.net/payment/CatalogPayment.aspx"
                target="_blank"
                style={{ display: "inline-block" }}
              >
                <input type="hidden" name="LinkId" value="575b9479-2ed3-4535-befc-022dc1fc48b8" />
                <button
                  type="submit"
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Invoicing Demo Section */}
        {methodId === "invoicing" && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Invoicing Demo Card */}
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                Invoicing Demo
              </div>
              <div className="text-muted-foreground text-sm mb-2">
                Demo of the Invoicing feature, allowing merchants to send invoices and customers to pay online securely.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="https://invoicetest.authorize.net/Invoicing/UI/#/viewandpay/gIxybnoRK7yPZuREPOXstwztuzy4r2NF5l1ozIJy7KPEBYu8DhCMHnvM7Rj424q7"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
          </div>
        )}

        {/* SIM Demo Section */}
        {methodId === "sim" && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* SIM Receipt Link Demo Card */}
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                SIM - Receipt Link Demo
              </div>
              <div className="text-muted-foreground text-sm mb-2">
                Demo of receipt link flow, where the customer receives a link to
                view their payment receipt.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/link.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                SIM - Receipt Post Demo
              </div>
              <div className="text-muted-foreground text-sm">
                Demo of posting receipt data to a merchant endpoint after
                payment is completed.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/post.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                SIM - Receipt Post Demo v2
              </div>
              <div className="text-muted-foreground text-sm">
                Demo of posting receipt data with custom field mapping and
                defined fields.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/post2.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                SIM - Receipt Get Demo
              </div>
              <div className="text-muted-foreground text-sm">
                Demo of retrieving receipt data from a merchant endpoint after
                payment.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/get.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                SIM - Relay Response Demo
              </div>
              <div className="text-muted-foreground text-sm">
                Demo of the relay response flow, redirecting to the merchant
                site with the payment result.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/relay.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
          </div>
        )}
        {/* DPM Demo Section */}
        {methodId === "dpm" && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* DPM Hosted Payment Demo Card */}
            <div className="border rounded-lg bg-card p-4 flex flex-col gap-2 shadow">
              <div className="font-semibold text-primary">
                DPM - Hosted Payment Demo
              </div>
              <div className="text-muted-foreground text-sm mb-2">
                Demo of the Direct Post Method (DPM) hosted payment form, where the customer enters payment details directly on your site and the form is posted to Authorize.net.
              </div>
              <a
                className="bg-muted text-foreground px-3 py-1 rounded font-semibold shadow hover:bg-muted/80 text-center"
                href="/dpm-sim/dpm.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block" }}
              >
                Try Demo <ExternalLink className="inline align-text-bottom ml-1 w-4 h-4" aria-label="Opens external site" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoPage;
