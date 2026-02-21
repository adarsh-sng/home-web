import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

export default function RouteComponent() {
  return (
    /* MASTER CONTAINER
      - grid-cols-[1fr_minmax(0,1200px)_1fr]: Creates the 3 columns
      - gap-[1px]: Creates BOTH vertical and horizontal lines
      - bg-zinc-800: The color of the lines
    */
    <div className="grid grid-cols-[1fr_minmax(0,800px)_1fr]  w-full min-h-screen border-b border-zinc-800">
      <div className="  flex flex-col gap-4 p-4 ">
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-1 ">
          Sidebar Content
        </div>
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-1  ">
          Sidebar Content
        </div>
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-2 ">
          Sidebar Content
        </div>
      </div>

      <div className="bg-bg p-6 text-center ">
        {/* //date  */}
        {/* // day */}
        {/* profile picture */}
        {/* input box */}

        {/* grid of bookmarks with add functionality */}
        {/* quick actions menu */}

      </div>

      <div className="  flex flex-col gap-4 p-4 ">
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-1 ">
          Sidebar Content
        </div>
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-1  ">
          Sidebar Content
        </div>
        <div className="bg-card p-6 text-center backdrop-blur-md rounded-2xl flex-2 ">
          Sidebar Content
        </div>
      </div>
    </div>
  );
}
