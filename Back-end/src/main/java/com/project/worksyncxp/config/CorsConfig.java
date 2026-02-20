package com.project.worksyncxp.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {


    //Front-end na porta 5500( live server [vscode port default: http://127.0.0.1:5500 ])
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")        // aplica em todas as rotas /api/
                .allowedOrigins("http://127.0.0.1:5500")    //porta padrão  do Live Server
                .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}
