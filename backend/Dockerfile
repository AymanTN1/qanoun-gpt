# === Build Stage ===
FROM maven:3.9-eclipse-temurin-21-alpine AS build
ENV MAVEN_OPTS="-Djava.net.preferIPv4Stack=true"
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn package -DskipTests -B

# === Runtime Stage ===
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Security: run as non-root
RUN addgroup -S qanoun && adduser -S qanoun -G qanoun
USER qanoun

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
