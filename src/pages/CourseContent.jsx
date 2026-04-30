import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, FileText, Image, ExternalLink, ArrowLeft, ChevronRight } from "lucide-react";
import { COURSES } from "../lib/mockData";
import VideoPlayer from "../components/VideoPlayer";
import { PdfViewer, ImageViewer, LinkEmbed } from "../components/ContentViewers";

const TYPE_ICONS = {
  video: Play,
  pdf: FileText,
  image: Image,
  link: ExternalLink,
};

const CONTENT_TABS = [
  { id: "all", label: "All" },
  { id: "video", label: "Videos" },
  { id: "pdf", label: "PDFs" },
  { id: "image", label: "Images" },
  { id: "link", label: "Links" },
];

export default function CourseContent() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find((c) => c.slug === slug);
  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [contentTab, setContentTab] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const currentModule = course ? course.modules[activeModule] : null;

  const filteredLessons = useMemo(() => {
    if (!currentModule) return [];
    if (contentTab === "all") return currentModule.lessons;
    return currentModule.lessons.filter((l) => l.type === contentTab);
  }, [currentModule, contentTab]);

  const currentLesson = currentModule?.lessons[activeLesson];

  if (!course) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <p className="text-white/30 font-space">Course not found</p>
      </div>
    );
  }

  const renderContent = (lesson) => {
    if (!lesson) return null;
    switch (lesson.type) {
      case "video":
        return <VideoPlayer url={lesson.url} title={lesson.title} />;
      case "pdf":
        return <PdfViewer url={lesson.url} title={lesson.title} />;
      case "image":
        return <ImageViewer url={lesson.url} title={lesson.title} />;
      case "link":
        return <LinkEmbed url={lesson.url} title={lesson.title} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row pt-0">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-full md:w-80" : "w-0"
        } shrink-0 border-r border-white/[0.06] bg-[#080808] transition-all duration-300 overflow-hidden md:min-h-screen`}
      >
        <div className="p-5 border-b border-white/[0.06]">
          <button
            onClick={() => navigate(`/course/${slug}`)}
            className="flex items-center gap-2 text-xs font-space text-white/30 hover:text-white/60 mb-4 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to Course
          </button>
          <h2 className="font-sora font-semibold text-sm text-white/80 line-clamp-1">
            {course.title}
          </h2>
        </div>

        <div className="p-3 space-y-1 max-h-[calc(100vh-120px)] overflow-y-auto">
          {course.modules.map((module, mi) => (
            <div key={module.id}>
              <button
                onClick={() => {
                  setActiveModule(mi);
                  setActiveLesson(0);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-space transition-all ${
                  activeModule === mi
                    ? "bg-white/[0.06] text-white/80"
                    : "text-white/30 hover:text-white/50 hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-white/[0.04] flex items-center justify-center text-[9px] text-white/30 shrink-0">
                    {mi + 1}
                  </span>
                  <span className="line-clamp-1">{module.title}</span>
                </div>
              </button>

              {activeModule === mi && (
                <div className="ml-5 mt-1 space-y-0.5">
                  {module.lessons.map((lesson, li) => {
                    const Icon = TYPE_ICONS[lesson.type] || FileText;
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(li)}
                        className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded text-[11px] font-space transition-all ${
                          activeLesson === li
                            ? "text-white bg-white/[0.04]"
                            : "text-white/25 hover:text-white/45"
                        }`}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        <span className="line-clamp-1">{lesson.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Toggle sidebar on mobile */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed bottom-4 left-4 z-50 w-10 h-10 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/50"
      >
        <ChevronRight className={`w-4 h-4 transition-transform ${sidebarOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Main content */}
      <main className="flex-1 p-6 md:p-10 md:max-h-screen md:overflow-y-auto">
        {/* Content tabs */}
        <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2">
          {CONTENT_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setContentTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-space whitespace-nowrap transition-all ${
                contentTab === tab.id
                  ? "bg-white/[0.08] text-white border border-white/[0.1]"
                  : "text-white/30 hover:text-white/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Current content */}
        {currentLesson && (
          <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="font-sora font-semibold text-lg text-white/80 mb-6">
              {currentLesson.title}
            </h2>
            {renderContent(currentLesson)}
          </motion.div>
        )}

        {/* Filtered content list */}
        {contentTab !== "all" && (
          <div className="mt-8 space-y-3">
            {filteredLessons.map((lesson) => {
              const Icon = TYPE_ICONS[lesson.type] || FileText;
              return (
                <button
                  key={lesson.id}
                  onClick={() => {
                    const idx = currentModule.lessons.findIndex(
                      (l) => l.id === lesson.id
                    );
                    if (idx >= 0) setActiveLesson(idx);
                  }}
                  className="w-full flex items-center gap-4 p-4 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-all text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-white/40" />
                  </div>
                  <div>
                    <h4 className="text-sm font-space text-white/60">{lesson.title}</h4>
                    {lesson.duration && (
                      <span className="text-[10px] font-space text-white/25">{lesson.duration}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}