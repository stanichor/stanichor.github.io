# After changing the survey data run from the site root:
# LC_ALL=en_US.UTF-8 Rscript _scripts/rat-survey-intervals.R
# Pointwise equal-tailed Jeffreys intervals, in percentage points.

# EA 2020: condition each binomial posterior on its reported percentage
# rounded to one decimal. The mixture weights are Jeffreys prior predictive
# probabilities for the compatible counts, normalized over that set.
rounded_bounds <- function(share, n) {
  k <- 0:n
  k <- k[abs(100 * k / n - share) < .05]
  stopifnot(length(k) > 0)
  mixture_bounds(k, n, rep(1, length(k)))
}

mixture_bounds <- function(k, n, weights) {
  w <- weights * exp(lchoose(n, k) + lbeta(k + .5, n - k + .5) - lbeta(.5, .5))
  beta_bounds(k, n, w)
}

beta_bounds <- function(k, n, w) {
  a <- k + .5
  b <- n - k + .5
  cdf <- function(x) weighted.mean(pbeta(x, a, b), w)
  100 * vapply(c(.05, .95), function(q) {
    uniroot(function(x) cdf(x) - q, c(0, 1), tol = 1e-12)$root
  }, numeric(1))
}

# For a rounded, exhaustive breakdown keep only count vectors summing to n.
# For each binomial Jeffreys interval, integrate the other categories using
# their conditional Dirichlet(1/2, ..., 1/2) prior predictive probabilities.
rounded_breakdown <- function(row) {
  n <- row[["n"]]
  shares <- unlist(row$shares)
  reported <- which(!vapply(row$shares, is.null, logical(1)))
  possible <- lapply(shares, function(x) which(abs(100 * (0:n) / n - x) < .05) - 1)
  for (i in seq_along(reported)) {
    known <- row$known_counts[[reported[i]]]
    if (!is.null(known)) possible[[i]] <- intersect(possible[[i]], known)
  }
  k <- as.matrix(expand.grid(possible))
  k <- k[rowSums(k) == n, , drop = FALSE]
  stopifnot(nrow(k) > 0)
  pieces <- lgamma(k + .5) - lgamma(k + 1)
  result <- vector("list", length(row$shares))
  result[reported] <- lapply(seq_along(shares), function(j) {
    rest <- n - k[, j]
    log_w <- rowSums(pieces[, -j, drop = FALSE]) + lgamma(rest + 1) -
      lgamma(rest + (ncol(k) - 1) / 2)
    list(range = range(k[, j]), interval = mixture_bounds(k[, j], n, exp(log_w - max(log_w))))
  })
  result
}

# SSC 2014 reported shares of the entire sample. Enumerate the original
# choices before merging Asian responses and excluding those who declined.
ssc_race <- function(row) {
  total <- row$sample
  possible <- lapply(row$rounded_race, function(v) {
    tolerance <- if (v == trunc(v)) .5 else .05
    which(abs(100 * (0:total) / total - v) < tolerance) - 1
  })
  raw <- as.matrix(expand.grid(possible))
  raw <- raw[rowSums(raw) <= total, , drop = FALSE]
  n <- rowSums(raw)
  k <- cbind(raw[, 1], raw[, 2] + raw[, 3], raw[, 4:6])
  # Jeffreys predictive weights for response and the East Asian/Indian
  # split, then the same conditional model as rounded_breakdown.
  predictive <- function(x, m) lchoose(m, x) + lbeta(x + .5, m - x + .5)
  base <- predictive(n, total) + predictive(raw[, 2], k[, 2])
  pieces <- lgamma(k + .5) - lgamma(k + 1)
  # Use one joint distribution over the merged counts for all point
  # estimates so that the estimated shares sum to one.
  joint <- base + rowSums(pieces) + lgamma(n + 1) - lgamma(n + ncol(k) / 2)
  entries <- lapply(seq_len(ncol(k)), function(j) {
    x <- k[, j]
    rest <- n - x
    log_w <- base + rowSums(pieces[, -j, drop = FALSE]) + lgamma(rest + 1) -
      lgamma(rest + (ncol(k) - 1) / 2)
    weights <- exp(log_w - max(log_w))
    list(range = range(x), share = jsonlite::unbox(100 * weighted.mean(x / n, exp(joint - max(joint)))),
         interval = mixture_bounds(x, n, weights))
  })
  list(responses = range(n), entries = c(entries, list(NULL)))
}

# LW 2011: predict the unknown split between write-ins and blanks from
# the public subset using a Jeffreys beta-binomial model. Each split
# determines both the Other count and the denominator for every share.
lw_race <- function(row) {
  reported <- sum(unlist(row$reported_race))
  unknown <- row$sample - reported - row$write_ins - row$blanks
  stopifnot(unknown >= 0)
  x <- 0:unknown
  w <- exp(lchoose(unknown, x) + lbeta(row$write_ins + x + .5, row$blanks + unknown - x + .5))
  other <- row$write_ins + x
  n <- reported + other
  entries <- lapply(c(row$reported_race, list(other)), function(k) {
    if (is.null(k)) return(NULL)
    list(range = range(k), share = jsonlite::unbox(100 * weighted.mean(k / n, w)),
         interval = beta_bounds(k, n, w))
  })
  list(responses = range(n), entries = entries)
}

survey_bounds <- function(groups) {
  bounds <- list()
  for (group in groups) {
    for (row in group$surveys) {
      if (!is.null(row$unplotted)) next
      if (!is.null(row$reported_race)) {
        bounds[[paste0("lw-", row$year)]] <- lw_race(row)
        next
      }
      if (!is.null(row$rounded_race)) {
        bounds[[paste0("ssc-", row$year)]] <- ssc_race(row)
        next
      }
      if (!is.null(group$labels) && group$name == "EA" && !is.null(row$shares)) {
        bounds[[paste0("rounded-", row$year)]] <- rounded_breakdown(row)
        next
      }
      if (is.null(row$counts)) {
        if (is.null(row[["n"]])) next
        for (share in row$shares) {
          key <- paste0(share, "%/", row[["n"]])
          bounds[[key]] <- rounded_bounds(share, row[["n"]])
        }
        next
      }
      if (!is.null(group$labels)) {
        stopifnot(length(row$counts) == length(group$labels))
        if (group$name != "EA") {
          # Fourth choice on LW was Socialist through 2013.
          fourth <- if (group$name == "LessWrong" && row$year < 2014) 5 else 4
          shared <- unlist(row$counts[c(1:3, fourth)])
          stopifnot(length(shared) == 4)
          for (k in shared) {
            bounds[[paste(k, sum(shared), sep = "/")]] <-
              100 * qbeta(c(.05, .95), k + .5, sum(shared) - k + .5)
          }
        }
      }
      counts <- unlist(row$counts)  # Omit unreported categories.
      n <- if (is.null(row$respondents)) sum(counts) else row$respondents
      stopifnot(n > 0, all(counts >= 0 & counts <= n), is.null(row[["n"]]) || n == row[["n"]])
      for (k in counts) {
        key <- paste(k, n, sep = "/")
        bounds[[key]] <- 100 * qbeta(c(.05, .95), k + .5, n - k + .5)
      }
    }
  }
  bounds
}

for (topic in c("gender", "race", "religion", "education", "politics")) {
  path <- paste0("_data/rat_", topic)
  groups <- yaml::read_yaml(paste0(path, ".yml"))
  jsonlite::write_json(survey_bounds(groups), paste0(path, "_intervals.json"), digits = 7, pretty = TRUE, null = "null")
}
