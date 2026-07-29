package com.worknear.util;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * Date utility helpers shared across services.
 */
public final class DateUtils {

    private static final DateTimeFormatter DISPLAY_FORMAT =
            DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");

    private DateUtils() {}

    /** Format a LocalDateTime for display in API responses or notifications. */
    public static String format(LocalDateTime dt) {
        return dt != null ? dt.format(DISPLAY_FORMAT) : "—";
    }

    /** Check if a given expiry time has passed. */
    public static boolean isExpired(LocalDateTime expiry) {
        return expiry != null && LocalDateTime.now().isAfter(expiry);
    }

    /** Return expiry time N minutes from now. */
    public static LocalDateTime expiryFromNow(int minutes) {
        return LocalDateTime.now().plusMinutes(minutes);
    }
}
