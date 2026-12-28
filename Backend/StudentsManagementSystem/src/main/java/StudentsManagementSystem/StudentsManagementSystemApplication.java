package StudentsManagementSystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class StudentsManagementSystemApplication {

	public static void main(String[] args) {

		SpringApplication.run(StudentsManagementSystemApplication.class, args);
	}

}
/*
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Day1:
- Created project structure from Spring Initializer.
-- Dependencies:-
                 1. Spring Web:- used for REST APIs, Controllers and HTTP requests and uses deafult apache tomcat server.
                 2. Spring Data MongoDB:- used for connecting MongoDB, database operations and Repository layer.
				 3. Lombok:- used for automatically generating getters, setters and constructors.
				 4. Spring Boot DevTools:- used for auto restart and faster development.

- Connected MongoDB:-
		-- application.properties:-
			  spring.mongodb.uri=mongodb://localhost:27017/studentdb

		-- This connects the application to MongoDB.
		-- If studentdb is not present, MongoDB creates it automatically when the first document is inserted.

-- @SpringBootApplication:- it is main annotation ,it contains three sub main annotations.
			1.@Configuration:-It allows Spring to use this class as a source of configuration.
			
			2.@EnableAutoConfiguration:-Look at the dependencies I have added and automatically configure the application.
			
			3.@ComponentScan:-Find Spring components in this package and its sub-packages. and register as to ioc.
				

---------------------------------------------------------------------------------------------------------------------------------------------------

Day2:
- Created Model and Repository.

		-- Model:- Model is a POJO class that represents a MongoDB document.

			Annotations:-
						 1. @Document(collection = "students"):- used to map the class to a MongoDB collection.
						 2. @Data:- provided by Lombok, automatically generates getters, setters, toString(), equals() and hashCode() methods.
						 3. @Id:- used to identify the primary key of the document.

		-- Repository:- Repository provides database operations through Spring Data MongoDB.

			1. MongoRepository<StudentModel, String>:-
			   - StudentModel → Entity/Document class.
			   - String → Data type of the primary key.
			   - Provides built-in CRUD operations such as save(), findAll(), findById(), deleteById() etc.

----------------------------------------------------------------------------------------------------------------------------------------------------

Day3:
- Created Controllers and Services for business logic.

		-- Controller:- Controller handles HTTP requests from the client and returns responses.

			Annotations:-
						 1. @RestController:- used to create REST APIs and return JSON responses.
						 2. @RequestMapping:- used to define the base URL for APIs.
						 3. @PostMapping:- used to handle POST requests (Add Student).
						 4. @GetMapping:- used to handle GET requests (Get Students).
						 5. @PutMapping:- used to handle PUT requests (Update Student).
						 6. @DeleteMapping:- used to handle DELETE requests (Delete Student).
						 7. @PathVariable:- used to read values from the URL.
						 8. @RequestBody:- used to convert JSON request data into a Java object.

		-- Service:- Service layer contains the business logic of the application.

			Annotations:-
						 1. @Service:- used to create a service bean managed by Spring Boot.

			Responsibilities:-
						 1. Receives requests from the Controller.
						 2. Performs business logic.
						 3. Communicates with the Repository layer.
						 4. Returns the result back to the Controller.

		-- Request Flow:-

			Client/Postman
				 ↓
			Controller
				 ↓
			Service
				 ↓
			Repository
				 ↓
			MongoDB
--------------------------------------------------------------------------------------------------------------------------------------
Day 4:
      Implemented Bean Validation for Student API.

Validation:-
      Validation ensures only valid data is accepted before storing it in MongoDB.

Added Dependency:
      spring-boot-starter-validation → Provides validation annotations.

Annotations Used:-

1. @NotBlank
      Field cannot be null, empty, or contain only spaces.

2. @Email
      Checks whether the email follows a valid email format.
      Does not verify if the email actually exists.

3. @Min and @Max
      Restrict numeric values within a specified range.
      Used to validate the student's age.

4. @Valid
      Applied in the Controller before @RequestBody.
      Automatically validates the incoming request.
      If validation fails, the request never reaches the Service layer.
      
-----------------------------------------------------------------------------------------------------------------------------------------
 Day 5:-
 		Handle Locally exceptions.
 	
 	1.Validation Exception:- 
 						The StudentModel Contains Some Validations Like NotNull, NotBlank, Min and Max.
 						so if the data comes from frontend  it does have this type of issue then data get not store in data base so it gets Exception.
 						
 	2. StudentNotFoundException:-
 						To Find the Contact with id ,if Not found then give Exceptions
 						So the Create your own Exception class like Exception and extends with RuntimeException and display our own message through constructor of RuntimeException.
 						
 	3. DuplicateEmailException:-
 						if Email are gets duplicate then this exception occures.
 						So the Create your own Exception class like Exception and extends with RuntimeException and display our own message through constructor of RuntimeException.

-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Day 6:-
		Manage Http code Through ResponseEntity<>
		
		200 ok → Request successful
		201 created → New resource created
		204 → Successfully deleted, no response body
		
		400 → You sent a bad/invalid request
		404 → Endpoint/resource not found
		409 → Conflict, e.g. duplicate email
		500 → Unexpected server error
		
		1.POST:- return ResponseEntity.status(HttpStatus.Created).body(student)
		
		2.GET:- return ResponseEntity.ok(student)
		
		3.PUT:- return ResponseEntity.ok(student)
		
		4.DELETE:- Return ResponseEntity.noContent().build()
		
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------	
Day 7:-
		Global Exception and Handle Custom API Response using ResponseApi<T> class.
		
			* Creted Api Response class for better response.
		
			* Then handle this exceptions like validation, internal, StudentNotFound and Duplicate Email for this i created global exception handling calss.
			
			*@RestContarollerAdvice :- this is class level exception, used to when exception occurs in controller then it goes to first @RestController advice. 
			
			*@ExceptionHandler:- this is Method level exception , used to When  particular exception occurs, execute this method.
			*
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Day 8:-
		 DTO (Data Transfer Object)

				DTO is an object used to transfer data between the client, controller, service, and database layers without directly exposing the database model.
`				RequestDTO` handles client input, while `ResponseDTO` controls the data returned to the client.

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Day 9:-
		 Pagination:-

				Pagination is used to divide a large number of records into smaller pages instead of returning all records at once.
				Ex= ?page=0&size=2.
				
		 Sorting:-

				Sorting is used to arrange records according to a particular field in ascending or descending order.	
				Ex= ?page=0&size=2&sort=name,asc.	
				
		Searching:-
				search the record by using name and maxAge And minAge .
				Ex= ?page=0&size=2&sort=name,asc&name=pra
				
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Day 10:-
		Logger:-
			Logging is the process of recording important events happening inside an application.
			In Spring Boot, we use SLF4J + Logback and create a logger using LoggerFactory. 
			The main log levels are 
				INFO for normal operations, 
				WARN for unusual or invalid situations, 
				ERROR for unexpected failures. 
				For unexpected exceptions, we can use logger.error("Unexpected error occurred", ex) to print the complete stack trace.
			We use {} as a placeholder instead of string concatenation, 
			for example logger.info("Student created with id: {}", id). Logging helps with debugging, monitoring, and finding errors without using System.out.println(). 
			
/*
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Day 11:-
        Authentication & Authorization

        Authentication:-
                Authentication verifies who the user is.
                Example: Login using username and password.

        Authorization:-
                Authorization checks what an authenticated user is allowed to do.
                Example: ADMIN can add, update and delete records,
                while USER has only the permissions assigned to their role.

        1. Spring Security:-
                Used to secure REST APIs and control access to endpoints.
                It checks whether a request is authenticated and authorized.

        2. Password Hashing using BCrypt:-
                BCrypt is used to hash passwords before storing them in the database.
                Passwords are not stored as plain text.
                BCrypt hashes cannot be directly decrypted.
                During login, the entered password is checked against the stored hash.

        3. User Registration:-
                Allows a new user to create an account using registration details.
                The password is hashed before saving the user in MongoDB.

        4. Login:-
                Verifies the user's credentials.
                If the credentials are valid, the application generates a JWT token.

        5. JWT (JSON Web Token):-
                JWT is used to represent authenticated user information.
                The client sends the token with subsequent API requests.

                Authorization Header:
                Authorization: Bearer <JWT_TOKEN>

        6. JwtAuthenticationFilter:-
                Extends OncePerRequestFilter.
                Reads the JWT token from the Authorization header.
                Validates the token and extracts the username and role.
                If valid, it stores the user's authentication details
                in the Spring SecurityContext.

        7. Roles (ADMIN and USER):-
                Roles are used to control access to application features.

                ADMIN:- Can perform operations permitted to administrators.
                USER:- Can perform operations permitted to regular users.

                Example:
                GET    → View records
                POST   → Add records
                PUT    → Update records
                DELETE → Delete records

                Access depends on the permissions configured for each role.

        8. Security Configuration (SecurityConfig):-
                Configures Spring Security rules.

                - permitAll() → Allows access without authentication.
                - authenticated() → Requires an authenticated user.
                - hasRole("ADMIN") → Requires the ADMIN role.
                - hasAnyRole("USER", "ADMIN") → Allows either role.
                - SessionCreationPolicy.STATELESS → Does not use HTTP sessions
                  to maintain authentication between requests.
                - addFilterBefore() → Adds the JWT filter before the
                  UsernamePasswordAuthenticationFilter.

        Request Flow:-

                Register User
                      ↓
                Login with Credentials
                      ↓
                Generate JWT Token
                      ↓
                Send Request with Bearer Token
                      ↓
                JWT Authentication Filter
                      ↓
                Validate Token and Identify Role
                      ↓
                Check Authorization Rules
                      ↓
                Controller → Service → Repository → MongoDB

        Important:
                Authentication identifies the user.
                Authorization decides what the user can access.
                JWT carries claims; Spring Security uses the validated
                authentication and configured authorization rules to
                control access to protected APIs.

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
	Day 12:-
	
		Database-Level Improvements:-
		
			1. MongoDB Indexing 
				- Unique Index
				- Single Field Index
				- Compound Index
			
			2. Query Optimization 
				- IXSCAN vs COLLSCAN
				- explain() and execution statistics
			
			3. MongoDB Schema Validation 
				- Required fields
				- Data type validation
				- Minimum and maximum value validation
				- Strict validation level and error action
			
			4. Duplicate Key Exception Handling 
				- Handling MongoDB duplicate key errors
				- Returning proper HTTP 409 Conflict response
			
			5. DTO vs Projection 
				- DTO for controlling API response data
				- Interface-based projection for fetching selected fields
			
			6. Cursor-Based Pagination 
				- Using MongoDB ObjectId as a cursor
				- Fetching records using _id with $gt
				- Sorting and limiting results
				- Returning nextCursor and hasNext
				
-------------------------------------------------------------------------------------------------------------------------------
*/
