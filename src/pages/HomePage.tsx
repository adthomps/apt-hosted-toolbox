import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, CheckCircle, ShieldAlert, Play, BookOpen, Sparkles } from 'lucide-react';
import { comparisonCards } from '@/data';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/5 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Hosted Toolkit Information & Testing
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Compare payment integration methods for the Template Toolkit
          </p>
          <div className="flex items-center justify-center gap-4">
            <Badge variant="outline" className="gap-2">
              <ShieldCheck className="h-4 w-4" />
              Sandbox Environment
            </Badge>
            <a
              href="/feature-matrix"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition text-sm font-medium"
              style={{ textDecoration: 'none' }}
            >
              <Sparkles className="h-4 w-4" />
              Feature Matrix
            </a>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {comparisonCards.map((card) => {
            const isSaqA = card.badge.type === "saq-a";
            const hasDisplayMethods = card.displayMethods.length > 0;
            const hasKeyFeatures = card.keyFeatures.length > 0;

            return (
              <Card key={card.id} className="border-primary/20 flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap">
                    <span>{card.name}</span>
                    <Badge
                      variant="outline"
                      className={`gap-1 shrink-0 ${
                        isSaqA
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                          : "bg-amber-500/10 text-amber-600 border-amber-500/30"
                      }`}
                    >
                      {isSaqA ? <ShieldCheck className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
                      {card.badge.text}
                    </Badge>
                  </CardTitle>
                  <div className="text-xs text-muted-foreground bg-muted/50 rounded px-2 py-1 inline-block mt-2">
                    {card.pciScope}
                  </div>
                  <CardDescription className="mt-2">{card.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-1">
                  {hasDisplayMethods && (
                    <div>
                      <h4 className="font-medium mb-2">Display Methods:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {card.displayMethods.map((method, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-primary" />
                            {method}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {hasKeyFeatures && (
                    <div>
                      <h4 className="font-medium mb-2">Key Features:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {card.keyFeatures.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div>
                    <h4 className="font-medium mb-2">Best For:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {card.bestUseCases.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-1 flex-wrap">
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/overview/${card.id}`)}
                    className="flex-1 gap-1"
                  >
                    <BookOpen className="h-4 w-4" />
                    Overview
                  </Button>
                  <Button
                    onClick={() => navigate(`/demo/${card.id}`)}
                    className="flex-1 gap-1"
                  >
                    <Play className="h-4 w-4" />
                    Demo
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
