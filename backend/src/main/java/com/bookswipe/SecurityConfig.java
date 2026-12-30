
package com.bookswipe;

import com.bookswipe.repository.UserRepository;
import com.bookswipe.service.JwtService;
import com.bookswipe.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

@Configuration
public class SecurityConfig {

        @Bean
        public JwtAuthenticationFilter jwtAuthenticationFilter(
                        JwtService jwtService,
                        UserRepository userRepository) {
                return new JwtAuthenticationFilter(jwtService, userRepository);
        }

        @Bean
        public SecurityFilterChain securityFilterChain(
                        HttpSecurity http,
                        JwtAuthenticationFilter jwtAuthenticationFilter) throws Exception {

                http
                                .cors(cors -> {
                                })
                                .csrf(csrf -> csrf.disable())

                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                                .formLogin(form -> form.disable())
                                .httpBasic(basic -> basic.disable())

                                .authorizeHttpRequests(auth -> auth

                                                // Public registration and login
                                                .requestMatchers(HttpMethod.POST,
                                                                "/api/users/register",
                                                                "/api/users/login")
                                                .permitAll()

                                                // Only ADMIN can access admin endpoints
                                                .requestMatchers("/api/admin/**")
                                                .hasRole("ADMIN")

                                                // Only AUTHOR can submit books
                                                .requestMatchers(HttpMethod.POST, "/api/books")
                                                .hasRole("AUTHOR")

                                                // AUTHOR or ADMIN can update books
                                                .requestMatchers(HttpMethod.PUT, "/api/books/**")
                                                .hasAnyRole("AUTHOR", "ADMIN")

                                                // AUTHOR or ADMIN can delete books
                                                .requestMatchers(HttpMethod.DELETE, "/api/books/**")
                                                .hasAnyRole("AUTHOR", "ADMIN")

                                                // All other endpoints require authentication
                                                .anyRequest().authenticated())

                                .addFilterBefore(
                                                jwtAuthenticationFilter,
                                                UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }

        @Bean
        public UserDetailsService userDetailsService(UserRepository userRepository) {

                return email -> userRepository.findByEmail(email)
                                .map(user -> org.springframework.security.core.userdetails.User
                                                .withUsername(user.getEmail())
                                                .password(user.getPassword())
                                                .roles(user.getRole().name())
                                                .build())
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        }

        @Bean
        public CorsConfigurationSource corsConfigurationSource() {

                CorsConfiguration configuration = new CorsConfiguration();

                configuration.setAllowedOrigins(
                                List.of(
                                                "http://localhost:5173",
                                                "https://bookswipe-frontend-03wy.onrender.com"));

                configuration.setAllowedMethods(
                                List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

                configuration.setAllowedHeaders(
                                List.of("Authorization", "Content-Type"));

                configuration.setAllowCredentials(false);
                configuration.setMaxAge(3600L);

                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

                source.registerCorsConfiguration("/**", configuration);

                return source;
        }
}
