"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, ShieldCheck, LogOut, Package } from "lucide-react";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  status: "active" | "inactive";
}

export default function Dashboard() {
  useEffect(() => {
  const mode = document.cookie
    .split("; ")
    .find(c => c.startsWith("waf="))
    ?.split("=")[1]
  setWafEnabled(mode !== "off")
}, [])

  const router = useRouter();
  const [wafEnabled, setWafEnabled] = useState(true);
  const [isToggling, setIsToggling] = useState(false);
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: "Premium Security Suite",
      description:
        "Advanced threat protection with real-time monitoring and automated response capabilities.",
      price: "$299/month",
      category: "Security",
      status: "active",
    },
    {
      id: 2,
      name: "Cloud Infrastructure Manager",
      description:
        "Comprehensive cloud resource management with cost optimization and performance analytics.",
      price: "$199/month",
      category: "Infrastructure",
      status: "active",
    },
    {
      id: 3,
      name: "Data Analytics Platform",
      description:
        "Powerful data processing and visualization tools for business intelligence and insights.",
      price: "$399/month",
      category: "Analytics",
      status: "active",
    },
    {
      id: 4,
      name: "API Gateway Pro",
      description:
        "Enterprise-grade API management with rate limiting, authentication, and monitoring.",
      price: "$149/month",
      category: "API Management",
      status: "inactive",
    },
    {
      id: 5,
      name: "DevOps Automation Suite",
      description:
        "Complete CI/CD pipeline automation with deployment orchestration and testing frameworks.",
      price: "$249/month",
      category: "DevOps",
      status: "active",
    },
    {
      id: 6,
      name: "Compliance Monitor",
      description:
        "Automated compliance checking and reporting for various industry standards and regulations.",
      price: "$179/month",
      category: "Compliance",
      status: "active",
    },
  ]);

const handleWafToggle = async (enabled: boolean) => {
  // optimistic UI
  setIsToggling(true)

  try {
    const res = await fetch("/api/toggle-waf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",          // ① send / receive cookies
      body: JSON.stringify({ mode: enabled ? "on" : "off" }),
    })

    const data = await res.json().catch(() => ({}))

    if (res.ok && data.wafMode) {
      setWafEnabled(data.wafMode === "on") // ② use truth from server
    } else {
      console.error("Toggle failed:", data.message || res.statusText)
    }
  } catch (err) {
    console.error("Network error:", err)
  } finally {
    setIsToggling(false)
  }
}


  const handleLogout = () => {
    window.location.reload();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Package className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">
              Product Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-6">
            {/* WAF Toggle */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                {wafEnabled ? (
                  <ShieldCheck className="h-5 w-5 text-green-600" />
                ) : (
                  <Shield className="h-5 w-5 text-gray-400" />
                )}
                <span className="text-sm font-medium text-gray-700">
                  WAF {wafEnabled ? "ON" : "OFF"}
                </span>
              </div>
              <Switch
                checked={wafEnabled}
                onCheckedChange={handleWafToggle}
                disabled={isToggling}
                className="data-[state=checked]:bg-green-600"
              />
              <Badge
                variant={wafEnabled ? "default" : "secondary"}
                className="ml-2"
              >
                {wafEnabled ? "Protected" : "Disabled"}
              </Badge>
            </div>

            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Available Products
          </h2>
          <p className="text-gray-600">
            Manage and monitor your product portfolio
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="hover:shadow-lg transition-shadow duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-semibold leading-tight">
                    {product.name}
                  </CardTitle>
                  <Badge
                    variant={
                      product.status === "active" ? "default" : "secondary"
                    }
                    className="ml-2 flex-shrink-0"
                  >
                    {product.status}
                  </Badge>
                </div>
                <CardDescription className="text-sm text-gray-600 mt-1">
                  {product.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">
                    {product.price}
                  </span>
                  <Button
                    size="sm"
                    variant={
                      product.status === "active" ? "default" : "outline"
                    }
                  >
                    {product.status === "active" ? "Manage" : "Activate"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
