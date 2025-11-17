import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink, Mail, Github } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* 헤더/네비게이션 */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold text-foreground">
            바이브 코딩
          </div>
          <div className="hidden gap-6 md:flex">
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              소개
            </a>
            <a href="#projects" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              프로젝트
            </a>
            <a href="#skills" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              스킬
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              연락처
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* 히어로 섹션 */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              바이브 코딩 첫 Next.js 프로젝트
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              안녕하세요! 저는 개발자입니다. 제 코딩 결과물과 프로젝트를 공유하는 포트폴리오 웹사이트입니다.
              다양한 프로젝트를 통해 성장하고 있습니다.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <a href="#projects">
                  프로젝트 보기
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="#contact">
                  연락하기 <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* 프로젝트 섹션 */}
        <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              프로젝트
            </h2>
            <p className="mt-2 text-lg leading-8 text-muted-foreground">
              제가 작업한 프로젝트들을 확인해보세요
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {/* 프로젝트 카드 예시 1 */}
            <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <div className="flex h-48 items-center justify-center bg-muted">
                <span className="text-muted-foreground">프로젝트 이미지</span>
              </div>
              <CardHeader>
                <CardTitle>프로젝트 제목 1</CardTitle>
                <CardDescription>
                  프로젝트에 대한 설명을 여기에 작성하세요. 사용한 기술 스택과 주요 기능을 간단히 소개합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    자세히 보기 <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    GitHub <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              </CardFooter>
            </Card>

            {/* 프로젝트 카드 예시 2 */}
            <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <div className="flex h-48 items-center justify-center bg-muted">
                <span className="text-muted-foreground">프로젝트 이미지</span>
              </div>
              <CardHeader>
                <CardTitle>프로젝트 제목 2</CardTitle>
                <CardDescription>
                  프로젝트에 대한 설명을 여기에 작성하세요. 사용한 기술 스택과 주요 기능을 간단히 소개합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    자세히 보기 <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    GitHub <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              </CardFooter>
            </Card>

            {/* 프로젝트 카드 예시 3 */}
            <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <div className="flex h-48 items-center justify-center bg-muted">
                <span className="text-muted-foreground">프로젝트 이미지</span>
              </div>
              <CardHeader>
                <CardTitle>프로젝트 제목 3</CardTitle>
                <CardDescription>
                  프로젝트에 대한 설명을 여기에 작성하세요. 사용한 기술 스택과 주요 기능을 간단히 소개합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    자세히 보기 <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
                <Button variant="link" asChild className="p-0">
                  <a href="#">
                    GitHub <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 스킬 섹션 */}
        <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              기술 스택
            </h2>
            <p className="mt-2 text-lg leading-8 text-muted-foreground">
              제가 사용하는 주요 기술들입니다
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:max-w-none">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Next.js", category: "프레임워크" },
                { name: "React", category: "라이브러리" },
                { name: "TypeScript", category: "언어" },
                { name: "Tailwind CSS", category: "스타일링" },
                { name: "Node.js", category: "런타임" },
                { name: "MongoDB", category: "데이터베이스" },
                { name: "Git", category: "도구" },
                { name: "Docker", category: "도구" },
              ].map((skill) => (
                <Card key={skill.name} className="text-center transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg">{skill.name}</CardTitle>
                    <CardDescription>{skill.category}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 연락처 섹션 */}
        <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              연락하기
            </h2>
            <p className="mt-2 text-lg leading-8 text-muted-foreground">
              프로젝트나 협업에 관심이 있으시다면 언제든 연락주세요
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Card asChild className="cursor-pointer transition-shadow hover:shadow-lg">
                <a href="mailto:your-email@example.com" className="flex flex-col items-center p-6 text-center">
                  <Mail className="mb-4 h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">이메일</CardTitle>
                  <CardDescription className="mt-2">
                    your-email@example.com
                  </CardDescription>
                </a>
              </Card>
              <Card asChild className="cursor-pointer transition-shadow hover:shadow-lg">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-6 text-center"
                >
                  <Github className="mb-4 h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">GitHub</CardTitle>
                  <CardDescription className="mt-2">
                    github.com/username
                  </CardDescription>
                </a>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="border-t bg-background">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 바이브 코딩. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
