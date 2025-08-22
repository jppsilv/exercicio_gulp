const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const obfuscate = require('gulp-obfuscate');
const imagemin = require('gulp-imagemin');

function compilaSass() {
    return gulp.src('./source/styles/*.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({
            outputStyle: 'compressed'
        }))
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest('./build/styles'));
}


function comprimeImagens() {
    return gulp.src('source/images/**/*.{jpg,png,gif,svg}')
        .pipe(imagemin())
        .pipe(gulp.dest('build/images'));
}

function comprimeJavaScript() {
    return gulp.src('./source/scripts/*.js')
        .pipe(uglify())
        .pipe(obfuscate())
        .pipe(gulp.dest('./build/scripts'));
}

exports.default = gulp.series(compilaSass, comprimeImagens, comprimeJavaScript);


function watchFiles() {
    gulp.watch('./source/styles/*.scss', { ignoreInitial: false }, compilaSass);
    gulp.watch('source/images/**/*.{jpg,png,gif,svg}', { ignoreInitial: false }, comprimeImagens);
    gulp.watch('./source/scripts/*.js', { ignoreInitial: false }, comprimeJavaScript);
}

exports.watch = watchFiles;


exports.compilaSass = compilaSass;
exports.comprimeImagens = comprimeImagens;
exports.comprimeJavaScript = comprimeJavaScript;