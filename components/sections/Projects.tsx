"use client";
import { projects } from "@/data/data";
import ProjectCard from "../ui/projectCard";
import Separative from "../ui/separative";
import { Project } from "../ui/projectCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import WheelGesturesPlugin from "embla-carousel-wheel-gestures";
import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Projects() {
  const tabColor="text-white/60! hover:text-white! data-active:text-white! text-[10px]! md:text-base!"
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const count = api?.scrollSnapList().length ?? 0;
  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);
  return (
    <div className="w-4/5 m-auto">
      <div className="w-full">
        <h3 className="section-title">Projects</h3>

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[WheelGesturesPlugin()]}
          >
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="m-auto mt-10">
              <TabsTrigger className={`${tabColor}`} value="all">All</TabsTrigger>    
              <TabsTrigger className={`${tabColor}`} value="react">React</TabsTrigger>
              <TabsTrigger className={`${tabColor}`} value="wordpress">WordPress</TabsTrigger>
              <TabsTrigger className={`${tabColor}`} value="salla">Salla</TabsTrigger>
              <TabsTrigger className={`${tabColor}`} value="zid,lak">Zid,Lak</TabsTrigger>
              <TabsTrigger className={`${tabColor}`} value="html&css">html&css</TabsTrigger>

            </TabsList>
              <TabsContent value="all">
               <CarouselContent className="min-h-100 md:min-h-120 items-center w-full ">
                {projects.map((project, index) => (
                  <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
               </CarouselContent>
              </TabsContent>
              <TabsContent value="react">
                 <CarouselContent className="min-h-100 md:min-h-120items-center w-full">
                {projects
                  .filter((project: Project) =>
                    project.langs.includes("react"),
                  )
                  .map((project, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
                 </CarouselContent>
              </TabsContent>
              <TabsContent value="wordpress">
                <CarouselContent className="min-h-100 md:min-h-120 items-center w-full">
                {projects
                  .filter((project: Project) =>
                    project.langs.includes("wordpress"),
                  )
                  .map((project, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
                 </CarouselContent>
              </TabsContent>
              <TabsContent value="salla">
                <CarouselContent className="min-h-100 md:min-h-120 items-center w-full">
                {projects
                  .filter((project: Project) => project.langs.includes("salla"))
                  .map((project, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
               </CarouselContent>
              </TabsContent>
              <TabsContent value="zid,lak">
                <CarouselContent className="min-h-100 md:min-h-120 items-center w-full">
                {projects
                  .filter(
                    (project: Project) =>
                      project.langs.includes("zid") ||
                      project.langs.includes("lak"),
                  )
                  .map((project, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
                  </CarouselContent>
              </TabsContent>
               <TabsContent value="html&css">
                <CarouselContent className="min-h-100 md:min-h-120 items-center w-full">
                {projects
                  .filter((project: Project) => project.langs.includes("html") && project.langs.includes("css") && !project.langs.includes("react"))
                  .map((project, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-1/2 lg:basis-1/3 ">
                      <ProjectCard project={project} />
                    </CarouselItem>
                  ))}
               </CarouselContent>
              </TabsContent>
          </Tabs>
          <CarouselPrevious className="hover:text-primary-text/50" />
          <CarouselNext className="hover:text-primary-text/50" />
        </Carousel>
        <div className="flex justify-center gap-2 md:mt-6">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                current === index ? "w-6 bg-primary" : "w-2 bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
      <Separative />
    </div>
  );
}
