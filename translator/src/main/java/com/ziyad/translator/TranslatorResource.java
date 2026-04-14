package com.ziyad.translator;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import jakarta.annotation.security.RolesAllowed;

@Path("/translate")
public class TranslatorResource {

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response translate(@QueryParam("text") String text) {
        if (text == null || text.isEmpty()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\":\"Text parameter is required\"}")
                    .build();
        }

        // TODO: Call LLM API (e.g., Gemini) here
        String translatedText = "Darija translation of: " + text;

        return Response.ok("{\"translation\":\"" + translatedText + "\"}").build();
    }
}
