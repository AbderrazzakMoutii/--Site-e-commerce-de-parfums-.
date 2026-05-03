FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    git curl zip unzip libpq-dev \
    && docker-php-ext-install pdo pdo_pgsql

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

COPY backend/ .

RUN composer install --no-dev --optimize-autoloader

RUN php artisan storage:link

RUN php artisan migrate --seed --force 2>/dev/null || true

EXPOSE 10000

CMD php artisan serve --host=0.0.0.0 --port=10000