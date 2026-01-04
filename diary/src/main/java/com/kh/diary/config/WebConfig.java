package com.kh.diary.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.File;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.upload-dir:./uploads}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 상대 경로를 절대 경로로 변환
        File dir = new File(uploadDir);
        if (!dir.isAbsolute()) {
            String projectRoot = System.getProperty("user.dir");
            dir = new File(projectRoot, uploadDir);
        }
        
        String absolutePath = dir.getAbsolutePath();
        String filePath = absolutePath.replace("\\", "/");
        if (!filePath.endsWith("/")) {
            filePath += "/";
        }
        
        // Windows 경로 처리: file:///C:/path 형식
        if (filePath.startsWith("/")) {
            filePath = filePath.substring(1); // 맨 앞 / 제거
        }
        
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:///" + filePath);
    }

    // CORS 설정 (개발 환경용 - proxy 사용 시 불필요하지만 추가 보안)
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
        
        registry.addMapping("/uploads/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:3000")
                .allowedMethods("GET", "OPTIONS");
    }
}
