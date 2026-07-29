package com.worknear.config;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;

    @Value("${app.cors.allowed-origins}")
    private String allowedOrigins;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
                .csrf(AbstractHttpConfigurer::disable)

                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                .headers(headers -> headers
                        .frameOptions(frame -> frame.sameOrigin()) // H2 console support
                        .contentTypeOptions(ct -> {})
                        .httpStrictTransportSecurity(hsts ->
                                hsts.includeSubDomains(true)
                                        .maxAgeInSeconds(31536000))
                        .referrerPolicy(ref ->
                                ref.policy(
                                        ReferrerPolicyHeaderWriter.ReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN))
                        .contentSecurityPolicy(csp ->
                                csp.policyDirectives(
                                        "default-src 'self'; script-src 'self'; object-src 'none'"))
                )

                .authorizeHttpRequests(auth -> auth

                        // ===========================
                        // PUBLIC ENDPOINTS
                        // ===========================
                        .requestMatchers(

                                "/",

                                "/error",

                                "/h2-console/**",

                                "/uploads/**",

                                "/api/upload/**",          // Cloudinary Upload

                                "/api/files/**",

                                "/api/otp/**",

                                "/api/tasks/analyze",

                                "/api/auth/login",

                                "/api/auth/register/customer",

                                "/api/auth/register/worker",

                                "/api/auth/verify-otp",

                                "/api/auth/forgot-password",

                                "/api/auth/reset-password",

                                "/api/auth/refresh-token"

                        ).permitAll()

                        .requestMatchers(HttpMethod.GET,
                                "/api/workers/nearby",
                                "/api/workers/{id}")
                        .permitAll()

                        // ===========================
                        // ADMIN
                        // ===========================
                        .requestMatchers("/api/admin/**")
                        .hasRole("ADMIN")

                        // ===========================
                        // CUSTOMER
                        // ===========================
                        .requestMatchers("/api/customers/**")
                        .hasRole("CUSTOMER")

                        .requestMatchers(HttpMethod.POST, "/api/tasks")
                        .hasRole("CUSTOMER")

                        .requestMatchers("/api/tasks/my-tasks")
                        .hasRole("CUSTOMER")

                        .requestMatchers("/api/payments/create-order")
                        .hasAnyRole("CUSTOMER", "ADMIN")

                        .requestMatchers("/api/payments/verify")
                        .hasAnyRole("CUSTOMER", "ADMIN")

                        // ===========================
                        // WORKER
                        // ===========================
                        .requestMatchers("/api/workers/me")
                        .hasRole("WORKER")

                        .requestMatchers("/api/workers/jobs/**")
                        .hasRole("WORKER")

                        .requestMatchers("/api/workers/earnings/**")
                        .hasRole("WORKER")

                        .requestMatchers(HttpMethod.PUT,
                                "/api/workers/availability")
                        .hasRole("WORKER")

                        .requestMatchers("/api/tasks/available")
                        .hasRole("WORKER")

                        // ===========================
                        // EVERYTHING ELSE
                        // ===========================
                        .anyRequest()
                        .authenticated()

                )

                .authenticationProvider(authenticationProvider())

                .addFilterBefore(jwtAuthFilter,
                        UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
                Arrays.asList(allowedOrigins.split(",")));

        configuration.setAllowedMethods(List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "PATCH",
                "OPTIONS"));

        configuration.setAllowedHeaders(List.of(
                "Authorization",
                "Content-Type",
                "Accept",
                "Origin",
                "X-Requested-With"));

        configuration.setExposedHeaders(
                List.of("Authorization"));

        configuration.setAllowCredentials(true);

        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider();

        provider.setUserDetailsService(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder());

        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}