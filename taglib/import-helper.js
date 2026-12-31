var relativeImportPath = require('relative-import-path').relativeImportPath;

// Imports one of this taglib's helpers into a template, once, and returns its name.
module.exports = function importHelper (file, t, path, name) {
  if (!file[name]) {
    // The first Marko 5 compilers only have the template's path as `sourceFileName`.
    var from = file.opts.filename || file.opts.sourceFileName;
    file[name] = file.path.scope.generateUid(name);
    file.path.pushContainer(
      'body',
      t.importDeclaration(
        [t.importDefaultSpecifier(t.identifier(file[name]))],
        t.stringLiteral(relativeImportPath(from, path))
      )
    );
  }

  return t.identifier(file[name]);
};
