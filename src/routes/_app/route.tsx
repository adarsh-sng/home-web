import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Card, CardLink, CardLinks, CardTitle } from "./-components/Card";
import Search from "./-components/Search";
import {
  GithubLogoIcon,
  FigmaLogoIcon,
  DatabaseIcon,
  StackIcon,
} from "@phosphor-icons/react";
import Time from "./-components/Time";

export const Route = createFileRoute("/_app")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,1024px)_1fr] w-full min-h-svh lg:min-h-screen gap-2">
      <div className="hidden lg:flex flex-col gap-4 p-4 border-r border-accent-red mask-t-from-10% mask-b-from-10%"></div>

      <div className="flex flex-col gap-4 md:gap-6 p-3 md:p-6 items-center mt-3">
        <Time />
        
        <Search />
        <div className="bg-card rounded-3xl border border-border-soft flex flex-col px-6 py-6 grow w-full ring-4 ring-accent-red/20 ">
          <Outlet />
        </div>
        <Card className="w-full">
          <CardTitle className="mb-4">Quick Actions</CardTitle>

          <CardLinks className="mask-l-from-0.3% mask-r-from-0.3%">
            <CardLink
              to="/"
              icon={<StackIcon size={16} weight="fill" />}
              className="flex-col"
            >
              Home
            </CardLink>
            <CardLink
              to="/pomodoro"
              icon={<FigmaLogoIcon size={16} weight="fill" />}
              className="flex-col"
            >
              Pomodoro
            </CardLink>
            <CardLink
              to="/reading"
              icon={<StackIcon size={16} weight="fill" />}
              className="flex-col"
            >
              Reading List
            </CardLink>
            <CardLink
              to="/notes"
              icon={<StackIcon size={16} weight="fill" />}
              className="flex-col"
            >
              Notes
            </CardLink>
          </CardLinks>
        </Card>
      </div>
      <div className="hidden lg:flex flex-col gap-4 p-4 border-l mask-t-from-10% mask-b-from-10%"></div>
    </div>
  );
}
