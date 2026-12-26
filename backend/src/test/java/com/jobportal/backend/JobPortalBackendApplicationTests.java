package com.jobportal.backend;

import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
@EnabledIfEnvironmentVariable(
    named = "RUN_DB_INTEGRATION_TESTS",
    matches = "true"
)
class JobPortalBackendApplicationTests {

	@Test
	void contextLoads() {
	}

}
