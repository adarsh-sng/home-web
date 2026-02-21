import { createFileRoute } from "@tanstack/react-router";


import {
  Card,
  CardTitle,
  CardDescription,
  CardLinks,
  CardLink,
} from "./-components/Card.tsx";


export const Route = createFileRoute("/_app/")({
  component: RouteComponent,
});

export default function RouteComponent() {
  return <div>Lol do </div>;
}
