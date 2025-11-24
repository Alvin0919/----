package com.waterball.academy.config;

import com.waterball.academy.domain.Chapter;
import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Lesson;
import com.waterball.academy.domain.VideoType;
import com.waterball.academy.repository.ChapterRepository;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.LessonRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

        @Bean
        CommandLineRunner initDatabase(CourseRepository courseRepository, LessonRepository lessonRepository,
                        ChapterRepository chapterRepository,
                        com.waterball.academy.repository.UserRepository userRepository,
                        com.waterball.academy.repository.UserCourseRepository userCourseRepository) {
                return args -> {
                        // Only seed if database is empty
                        if (courseRepository.count() > 0) {
                                System.out.println("Database already seeded. Skipping...");
                                return;
                        }

                        System.out.println("Seeding database with initial data...");

                        // ==================== Course 1: Spring Boot 實戰 ====================
                        Course course1 = new Course();
                        course1.setTitle("Spring Boot 實戰");
                        course1.setDescription("從零開始學習 Spring Boot，掌握企業級 Java 開發技能");
                        course1.setPrice(1200);
                        course1.setImageUrl(
                                        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60");
                        course1.setIsPublished(true);
                        course1 = courseRepository.save(course1);

                        // Chapter 1: 課程介紹&試聽
                        Chapter course1Chapter1 = createChapter(chapterRepository, course1, "課程介紹&試聽", "課程概覽與免費試聽內容",
                                        1);
                        createLesson(lessonRepository, course1, course1Chapter1, "課程介紹：這門課手把手帶你成為架構設計的高手",
                                        "https://www.youtube.com/embed/9SGDpanrc8U", "video", true, 1, 100,
                                        com.waterball.academy.domain.VideoType.YOUTUBE);
                        createLesson(lessonRepository, course1, course1Chapter1, "平台使用手冊",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", true, 2, 50,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // [TEST] Local Video Lesson for E2E Testing
                        createLesson(lessonRepository, course1, course1Chapter1, "Local Video Test",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", true, 3, 100, com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 2: 環境建置
                        Chapter course1Chapter2 = createChapter(chapterRepository, course1, "副本零：環境者指引", "開發環境準備與工具安裝",
                                        2);
                        createLesson(lessonRepository, course1, course1Chapter2, "環境建置與專案初始化",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 3, 100,
                                        com.waterball.academy.domain.VideoType.LOCAL);
                        createLesson(lessonRepository, course1, course1Chapter2, "IDE 設定與快捷鍵",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 4, 100,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 3: Spring Boot 核心
                        Chapter course1Chapter3 = createChapter(chapterRepository, course1, "副本一：行雲流水的設計底層思路",
                                        "Spring Boot 核心概念與架構", 3);
                        createLesson(lessonRepository, course1, course1Chapter3, "Spring Boot 核心概念",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 5, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);
                        createLesson(lessonRepository, course1, course1Chapter3, "依賴注入與控制反轉",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 6, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);
                        createLesson(lessonRepository, course1, course1Chapter3, "RESTful API 設計",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 7, 200,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // ==================== Course 2: React 前端開發 ====================
                        Course course2 = new Course();
                        course2.setTitle("React 前端開發完整攻略");
                        course2.setDescription("學習現代化前端開發，從 React 基礎到進階應用");
                        course2.setPrice(1500);
                        course2.setImageUrl(
                                        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60");
                        course2.setIsPublished(true);
                        course2 = courseRepository.save(course2);

                        // Chapter 1: React 基礎
                        Chapter course2Chapter1 = createChapter(chapterRepository, course2, "第一章：React 入門",
                                        "React 基礎概念與環境設置", 1);
                        createLesson(lessonRepository, course2, course2Chapter1, "React 入門",
                                        "https://www.youtube.com/embed/SqcY0GlETPk", "video", true, 1, 100,
                                        com.waterball.academy.domain.VideoType.YOUTUBE);
                        createLesson(lessonRepository, course2, course2Chapter1, "Components 與 Props",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 2, 100,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 2: React 核心
                        Chapter course2Chapter2 = createChapter(chapterRepository, course2, "第二章：State 與生命週期",
                                        "深入理解 React 狀態管理", 2);
                        createLesson(lessonRepository, course2, course2Chapter2, "State 與生命週期",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 3, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);
                        createLesson(lessonRepository, course2, course2Chapter2, "Hooks 完整指南",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 4, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 3: 進階主題
                        Chapter course2Chapter3 = createChapter(chapterRepository, course2, "第三章：進階應用", "路由管理與狀態管理", 3);
                        createLesson(lessonRepository, course2, course2Chapter3, "React Router 路由管理",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 5, 200,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // ==================== Course 3: Python 資料科學 ====================
                        Course course3 = new Course();
                        course3.setTitle("Python 資料科學入門");
                        course3.setDescription("學習 Python 在資料分析與機器學習的應用");
                        course3.setPrice(1800);
                        course3.setImageUrl(
                                        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60");
                        course3.setIsPublished(true);
                        course3 = courseRepository.save(course3);

                        // Chapter 1: Python 基礎
                        Chapter course3Chapter1 = createChapter(chapterRepository, course3, "第一章：Python 基礎",
                                        "Python 語法與基本應用", 1);
                        createLesson(lessonRepository, course3, course3Chapter1, "Python 基礎語法",
                                        "https://www.youtube.com/embed/_uQrJ0TkZlc", "video", true, 1, 100,
                                        com.waterball.academy.domain.VideoType.YOUTUBE);
                        createLesson(lessonRepository, course3, course3Chapter1, "NumPy 數值運算",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 2, 100,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 2: 資料處理
                        Chapter course3Chapter2 = createChapter(chapterRepository, course3, "第二章：資料處理", "Pandas 與資料分析",
                                        2);
                        createLesson(lessonRepository, course3, course3Chapter2, "Pandas 資料處理",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 3, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);
                        createLesson(lessonRepository, course3, course3Chapter2, "Matplotlib 資料視覺化",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 4, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 3: 機器學習
                        Chapter course3Chapter3 = createChapter(chapterRepository, course3, "第三章：機器學習入門", "機器學習基礎與應用",
                                        3);
                        createLesson(lessonRepository, course3, course3Chapter3, "機器學習基礎",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 5, 200,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // ==================== Course 4: Docker 容器化技術 ====================
                        Course course4 = new Course();
                        course4.setTitle("Docker 容器化技術實戰");
                        course4.setDescription("掌握 Docker 容器技術，實現應用程式的快速部署");
                        course4.setPrice(1000);
                        course4.setImageUrl(
                                        "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&auto=format&fit=crop&q=60");
                        course4.setIsPublished(true);
                        course4 = courseRepository.save(course4);

                        // Chapter 1: Docker 基礎
                        Chapter course4Chapter1 = createChapter(chapterRepository, course4, "第一章：Docker 入門",
                                        "Docker 基本概念與安裝", 1);
                        createLesson(lessonRepository, course4, course4Chapter1, "Docker 簡介與安裝",
                                        "https://www.youtube.com/embed/gAkwW2tuIqE", "video", true, 1, 100,
                                        com.waterball.academy.domain.VideoType.YOUTUBE);
                        createLesson(lessonRepository, course4, course4Chapter1, "Docker Image 與 Container",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 2, 100,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        // Chapter 2: Docker 實戰
                        Chapter course4Chapter2 = createChapter(chapterRepository, course4, "第二章：Docker 實戰應用",
                                        "Dockerfile 與容器編排", 2);
                        createLesson(lessonRepository, course4, course4Chapter2, "Dockerfile 撰寫",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 3, 150,
                                        com.waterball.academy.domain.VideoType.YOUTUBE);
                        createLesson(lessonRepository, course4, course4Chapter2, "Docker Compose 多容器管理",
                                        "/demo-videos/AI x BDD：規格驅動全自動開發術 _ 一次到位的 AI Coding，全台最高 CP 值且野心最大的規格驅動開發線上課程.mp4",
                                        "video", false, 4, 150,
                                        com.waterball.academy.domain.VideoType.LOCAL);

                        System.out.println("Database seeding completed successfully!");
                        System.out.println("Created 4 courses with chapters and lessons.");

                        // Create Default User
                        com.waterball.academy.domain.User user = new com.waterball.academy.domain.User();
                        user.setEmail("demo@example.com");
                        user.setPassword("password"); // In real app, this should be hashed
                        user.setNickname("Demo User");
                        user.setLevel(1);
                        user.setExp(0);
                        user = userRepository.save(user);
                        System.out.println("Created default user: demo@example.com / password");

                        // Grant access to all courses
                        createUserCourse(userCourseRepository, user, course1);
                        createUserCourse(userCourseRepository, user, course2);
                        createUserCourse(userCourseRepository, user, course3);
                        createUserCourse(userCourseRepository, user, course4);
                        System.out.println("Granted access to all courses for default user.");
                };
        }

        private void createUserCourse(com.waterball.academy.repository.UserCourseRepository repository,
                        com.waterball.academy.domain.User user, Course course) {
                com.waterball.academy.domain.UserCourse userCourse = new com.waterball.academy.domain.UserCourse();
                userCourse.setUserId(user.getId());
                userCourse.setCourseId(course.getId());
                userCourse.setPurchaseAt(java.time.LocalDateTime.now());
                repository.save(userCourse);
        }

        private Chapter createChapter(ChapterRepository chapterRepository, Course course, String title,
                        String description, int orderIndex) {
                Chapter chapter = new Chapter();
                chapter.setCourse(course);
                chapter.setTitle(title);
                chapter.setDescription(description);
                chapter.setOrderIndex(orderIndex);
                return chapterRepository.save(chapter);
        }

        private void createLesson(LessonRepository lessonRepository, Course course, Chapter chapter, String title,
                        String contentUrl, String contentType, boolean isTrial, int orderIndex, int expReward,
                        VideoType videoType) {
                Lesson lesson = new Lesson();
                lesson.setCourse(course);
                lesson.setChapter(chapter);
                lesson.setTitle(title);
                lesson.setContentType(contentType);
                lesson.setContentUrl(contentUrl);
                lesson.setIsTrial(isTrial);
                lesson.setOrderIndex(orderIndex);
                lesson.setExpReward(expReward);
                lesson.setVideoType(videoType);
                lessonRepository.save(lesson);
        }
}
