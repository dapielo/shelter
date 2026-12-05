package com.david.shelter.exception;

import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.transaction.CannotCreateTransactionException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Si Jackson encuentra un JSON mal formado (poruqe no se corresponde el texto de un campo con uno de los posibles valores de un Enum),
    // lanza esta excepcion, la capturamos aqui 

    // WebRequest es un objeto que contiene informacion de la peticion, Spring lo inyecta relleno de informacion automaticamente, igual que con otras
    // clases para las cuales tiene resolvedores, lo usamos para saber exactamnete en que endpoint se ha lanzado la excepcion.

    // Excepto para este primer hanlder, que captura una excepcion que no lanzamos nosotros, sino que la lanza jackson si no puede parsear un JSON
    // los mensajes de las respuestas nos vienen de las clases que las lanzan, de modo que lo unico que varia entre estos métodos es el código
    // de estado que les ponemos, el mensaje de error nos viene en la exception que viene como parametro y la ruta el el objeto Webrequest
    @ExceptionHandler (HttpMessageNotReadableException.class)
    public ResponseEntity<ExceptionBody> handleMalformedJSON(HttpMessageNotReadableException e, WebRequest request) {
        
        ExceptionBody body = new ExceptionBody(
            400, 
            "Alguno de los campos enviados tenía información incorrecta", 
            request.getDescription(false));

        return new ResponseEntity<ExceptionBody>(body, HttpStatus.BAD_REQUEST);
    }
    
    @ExceptionHandler (ResourceNotFoundException.class)
    public ResponseEntity<ExceptionBody> handleResourceNotFound(ResourceNotFoundException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            404, 
            e.getMessage(),
            request.getDescription(false) 
        );

        return new ResponseEntity<>(body, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UserException.class)
    public ResponseEntity<ExceptionBody> handleUserException(UserException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (PasswordNotMatchingException.class)
    public ResponseEntity<ExceptionBody> handlePasswordNotMatching(PasswordNotMatchingException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (FosterHomeException.class)
    public ResponseEntity<ExceptionBody> handleFosterHomeException(FosterHomeException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (PetException.class) 
    public ResponseEntity<ExceptionBody> handlePetException(PetException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (LoginException.class) 
    public ResponseEntity<ExceptionBody> handleLoginException(LoginException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (InvalidTokenException.class) 
    public ResponseEntity<ExceptionBody> handleInvalidToken(InvalidTokenException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (UserFromTokenNotFoundEception.class) 
    public ResponseEntity<ExceptionBody> handleUserFromTokenNotFound(UserFromTokenNotFoundEception e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            500, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler (AdptionAlreadyExistsException.class) 
    public ResponseEntity<ExceptionBody> handleAdoptionAlreadyExists(AdptionAlreadyExistsException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (AdoptionException.class) 
    public ResponseEntity<ExceptionBody> handleAdoptionException(AdoptionException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (FileStorageException.class) 
    public ResponseEntity<ExceptionBody> handleFileStorage(FileStorageException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            500, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler (UserNotAuthorizedException.class) 
    public ResponseEntity<ExceptionBody> handleUserNotAuthorized(UserNotAuthorizedException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            403, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler (InvalidImageNameException.class) 
    public ResponseEntity<ExceptionBody> handleUserNotAuthorized(InvalidImageNameException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler (InvalidEmailException.class) 
    public ResponseEntity<ExceptionBody> handleInvalidEmail (InvalidEmailException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            e.getMessage(), 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    // Esta excepcion salta en un controlador tiene un argumento marcado con @Valid, y el DTO no cumple la validacion con la que esta anotado
    @ExceptionHandler (MethodArgumentNotValidException.class) 
    public ResponseEntity<ExceptionBody> handleMethodArgumentNotValid (MethodArgumentNotValidException e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            400, 
            "Los datos enviados no eran correctos", 
            request.getDescription(false)
        );   

        return new ResponseEntity<>(body,HttpStatus.BAD_REQUEST);
    }

    // Salta cuando se viola una restriccion de la base de datos (por ejemplo la restriccion unica usuario-mascota de las adopciones,
    // si llegan dos peticiones a la vez). Es mas especifica que DataAccessException, asi que Spring usa esta.
    @ExceptionHandler (DataIntegrityViolationException.class)
    public ResponseEntity<ExceptionBody> handleDataIntegrityViolation(DataIntegrityViolationException e, WebRequest request) {

        log.warn("Violacion de integridad de datos en {}: {}", request.getDescription(false), e.getMostSpecificCause().getMessage());

        ExceptionBody body = new ExceptionBody(
            409,
            "La operación entra en conflicto con datos ya existentes (puede que ya se haya realizado)",
            request.getDescription(false)
        );

        return new ResponseEntity<>(body, HttpStatus.CONFLICT);
    }

    // Este error me salio una vez porque por error cerre el contenedor de la base de datos mientras estaba haciendo pruebas
    @ExceptionHandler (DataAccessException.class)
    public ResponseEntity<ExceptionBody> handleDataAccess(DataAccessException e, WebRequest request) {

        // Lo registramos en el log, si no, el error se pierde y no hay forma de saber que ha pasado
        log.error("Error de acceso a datos en {}", request.getDescription(false), e);

        ExceptionBody body = new ExceptionBody(
            503,
            "El servicio no está disponible en este momento, inténtalo más tarde",
            request.getDescription(false)
        );

        return new ResponseEntity<>(body, HttpStatus.SERVICE_UNAVAILABLE);
    }

    // Errores que puedan salir y que no son capturados en las anteriores
    @ExceptionHandler (Exception.class)
    public ResponseEntity<ExceptionBody> handleGeneric(Exception e, WebRequest request) {

        ExceptionBody body = new ExceptionBody(
            500,
            "Ha ocurrido un error inesperado",
            request.getDescription(false)
        );

        return new ResponseEntity<>(body, HttpStatus.INTERNAL_SERVER_ERROR);
}
}
